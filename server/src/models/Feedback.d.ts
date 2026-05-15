import mongoose from 'mongoose';
export declare const Feedback: mongoose.Model<{
    source: string;
    rawText: string;
    status: "UNREAD" | "REVIEWED" | "PLANNED";
    userId?: mongoose.Types.ObjectId | null;
    aiInsights?: {
        category: "BUG" | "FEATURE" | "UX" | "PRAISE" | "UNCATEGORIZED";
        sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE" | "UNKNOWN";
        keywords: string[];
    } | null;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    source: string;
    rawText: string;
    status: "UNREAD" | "REVIEWED" | "PLANNED";
    userId?: mongoose.Types.ObjectId | null;
    aiInsights?: {
        category: "BUG" | "FEATURE" | "UX" | "PRAISE" | "UNCATEGORIZED";
        sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE" | "UNKNOWN";
        keywords: string[];
    } | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    source: string;
    rawText: string;
    status: "UNREAD" | "REVIEWED" | "PLANNED";
    userId?: mongoose.Types.ObjectId | null;
    aiInsights?: {
        category: "BUG" | "FEATURE" | "UX" | "PRAISE" | "UNCATEGORIZED";
        sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE" | "UNKNOWN";
        keywords: string[];
    } | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    source: string;
    rawText: string;
    status: "UNREAD" | "REVIEWED" | "PLANNED";
    userId?: mongoose.Types.ObjectId | null;
    aiInsights?: {
        category: "BUG" | "FEATURE" | "UX" | "PRAISE" | "UNCATEGORIZED";
        sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE" | "UNKNOWN";
        keywords: string[];
    } | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    source: string;
    rawText: string;
    status: "UNREAD" | "REVIEWED" | "PLANNED";
    userId?: mongoose.Types.ObjectId | null;
    aiInsights?: {
        category: "BUG" | "FEATURE" | "UX" | "PRAISE" | "UNCATEGORIZED";
        sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE" | "UNKNOWN";
        keywords: string[];
    } | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    source: string;
    rawText: string;
    status: "UNREAD" | "REVIEWED" | "PLANNED";
    userId?: mongoose.Types.ObjectId | null;
    aiInsights?: {
        category: "BUG" | "FEATURE" | "UX" | "PRAISE" | "UNCATEGORIZED";
        sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE" | "UNKNOWN";
        keywords: string[];
    } | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    source: string;
    rawText: string;
    status: "UNREAD" | "REVIEWED" | "PLANNED";
    userId?: mongoose.Types.ObjectId | null;
    aiInsights?: {
        category: "BUG" | "FEATURE" | "UX" | "PRAISE" | "UNCATEGORIZED";
        sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE" | "UNKNOWN";
        keywords: string[];
    } | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    source: string;
    rawText: string;
    status: "UNREAD" | "REVIEWED" | "PLANNED";
    userId?: mongoose.Types.ObjectId | null;
    aiInsights?: {
        category: "BUG" | "FEATURE" | "UX" | "PRAISE" | "UNCATEGORIZED";
        sentiment: "POSITIVE" | "NEUTRAL" | "NEGATIVE" | "UNKNOWN";
        keywords: string[];
    } | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=Feedback.d.ts.map