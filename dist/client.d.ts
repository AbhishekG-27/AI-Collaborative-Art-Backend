import type { EllipseData, LineData } from "./types.js";
export declare const getDrawingsByRoomId: (roomId: string) => Promise<{
    drawings: {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        data: import("../lib/generated/prisma/runtime/library.js").JsonValue;
        type: import("../lib/generated/prisma/index.js").$Enums.DrawingType;
        layer: number;
        isVisible: boolean;
    }[];
} | null>;
export declare const uploadDrawingData: (data: LineData | EllipseData, roomId: string, userId: string) => Promise<{
    success: boolean;
    message: string;
}>;
export declare const checkIfUserInRoom: (userId: string, roomId: string) => Promise<{
    success: boolean;
    message: string;
}>;
export declare const addUserToRoom: (roomId: string, userId: string) => Promise<{
    success: boolean;
    message: string;
    errorType: string;
    currentRoom?: never;
    updatedUser?: never;
} | {
    success: boolean;
    message: string;
    errorType: string;
    currentRoom: {
        id: string;
        name: string;
    } | null;
    updatedUser?: never;
} | {
    success: boolean;
    message: string;
    updatedUser: {
        currentRoomId: string | null;
    };
    errorType?: never;
    currentRoom?: never;
}>;
export declare const removeUserFromRoomById: (userId: string) => Promise<{
    success: boolean;
    message: string;
    updatedUser: {
        id: string;
        name: string | null;
        createdAt: Date;
        updatedAt: Date;
        email: string;
        password: string;
        avatar: string | null;
        currentRoomId: string | null;
    };
} | {
    success: boolean;
    message: string;
    updatedUser?: never;
}>;
//# sourceMappingURL=client.d.ts.map