import crypto from "crypto"
import User from "./auth.model.js"
import ApiResponse from "../../common/utils/api-response.js"
import ApiError from "../../common/utils/api-error.js"
import { generateAccessToken } from "../../common/utils/jwt.utils.js"

const register  =  async ({name,email,password,role})=>{
    const existing  =  await User.findOne({email})
    if (existing) throw ApiError.conflict("email already exists")
        
        const {rawToken ,hashedToken} = generateAccessToken()

        const user = await User.create({
            name,
            email,
            password,
            role,
            verificationToken:hashedToken,
        })
 //user ko email bhejna hai  
  // Don't let email failure crash registration — user is already created
  try {
    await sendVerificationEmail(email, rawToken);
  } catch (err) {
    console.error("Failed to send verification email:", err.message);
  }  
const userObj  = user.toObject()
delete userObj.password
delete userObj.verificationToken

return userObj

}


const login = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) throw ApiError.unauthorized("Invalid email or password");

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw ApiError.unauthorized("Invalid email or password");

  if (!user.isVerified) {
    throw ApiError.forbidden("Please verify your email before logging in");
  }

  const accessToken = generateAccessToken({ id: user._id, role: user.role });
  const refreshToken = generateRefreshToken({ id: user._id });

  // Store hashed refresh token in DB so it can be invalidated on logout
  user.refreshToken = hashToken(refreshToken);
  await user.save({ validateBeforeSave: false });

  const userObj = user.toObject();
  delete userObj.password;
  delete userObj.refreshToken;

  return { user: userObj, accessToken, refreshToken };
};