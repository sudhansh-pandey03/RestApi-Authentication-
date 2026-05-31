import app from "../../app";
import validate from "../../common/middelware/validate.middleware";
import RegisterDto from "./dto/register.dto";

app.post("/register",validate(RegisterDto),)

