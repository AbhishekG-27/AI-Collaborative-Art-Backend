export declare class CollaborationManager {
    private rooms;
    private users;
    private userRooms;
    addUserToRoom(roomId: string, userId: string, socketId: string): void;
    removeUserFromRoom(socketId: string): void;
    getUserIdBySocketId(socketId: string): string | null;
    constructor();
}
//# sourceMappingURL=CollaborationManager.d.ts.map