import mongoose from "mongoose";

const actionLogSchema = new mongoose.Schema(
{
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    action:{
        type:String,
        enum:[
            "CHANGE_PASSWORD",
            "CHANGE_EMAIL",
            "RESET_PASSKEY",
            "REMOVE_TRUSTED_DEVICE",
            "DELETE_ACCOUNT"
        ],
        required:true
    },

    riskLevel:{
        type:String,
        enum:["LOW","MEDIUM","HIGH","CRITICAL"]
    },

    riskScore:Number,

    browser:String,

    platform:String,

    ip:String,

    location:{
        latitude:Number,
        longitude:Number,
        city:String
    },

    status:{
        type:String,
        enum:[
            "PENDING",
            "VERIFIED",
            "FAILED",
            "BLOCKED",
            "COMPLETED"
        ],
        default:"PENDING"
    },

    verificationMethod:{
        type:String,
        enum:[
            "PASSKEY",
            "OTP",
            "STEP_UP",
            "NONE"
        ],
        default:"NONE"
    }

},
{
    timestamps:true
});

export default mongoose.model("ActionLog",actionLogSchema);