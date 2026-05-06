import mongoose from "mongoose"

const technicalQuestionsSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Question is required"]
    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    },
    intention: {
        type: String,
        required: [true, "Intention is required"]
    },
    importance: {
        type: String,
        enum: ["high", "medium", "low"],
        lowercase: true,
        required: [true, "Importance is required"]
    }
}, {
    _id: false
})

const behavioralQuestionsSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Question is required"]
    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    },
    intention: {
        type: String,
        required: [true, "Intention is required"]
    },
    importance: {
        type: String,
        enum: ["high", "medium", "low"],
        lowercase: true,
        required: [true, "Importance is required"]
    }
}, {
    _id: false
})

const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: [true, "Skill is required"],
        trim: true
    },
    severity: {
        type: String,
        enum: ["high", "medium", "low"],
        lowercase: true,
        required: [true, "Severity is required"]
    }
}, {
    _id: false
})

const preperationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: [true, "Day is required"]
    },
    focus: {
        type: String,
        required: [true, "Focus is required"],
    },
    tasks: [{
        type: String,
        required: [true, "Task is required"]
    }]
}, {
    _id: false
})

const interviewReportSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "User is required"]
    },
    job_description: {
        type: String,
        required: [true, "Job description is required"],
        trim: true,
    },
    resume: {
        type: String
    },
    self_introduction: {
        type: String,
        required: [true, "Self Introduction is required"],
        trim: true
    },
    score: {
        type: Number,
        required: [true, "Score is required"],
        min: [0, "Score must be at least 0"],
        max: [100, "Score must be at most 100"]
    },
    technical_questions: [technicalQuestionsSchema],
    behavioral_questions: [behavioralQuestionsSchema],
    skill_gaps: [skillGapSchema],
    preparation_plan: [preperationPlanSchema],
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true
    }
}, {
    timestamps: true
})

const interviewReportModel = mongoose.model("InterviewReport", interviewReportSchema)
export default interviewReportModel