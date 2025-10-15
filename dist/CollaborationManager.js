export class CollaborationManager {
    rooms; // roomId -> Set of userIds
    users; // userId -> socketId
    userRooms; // userId -> roomId
    addUserToRoom(roomId, userId, socketId) {
        if (!this.rooms.has(roomId)) {
            this.rooms.set(roomId, new Set());
        }
        this.rooms.get(roomId)?.add(userId);
        this.users.set(userId, socketId);
        this.userRooms.set(userId, roomId); // Track which room the user is in
    }
    removeUserFromRoom(socketId) {
        const userId = this.getUserIdBySocketId(socketId);
        if (!userId)
            return console.error("User not found for socketId:", socketId);
        const roomId = this.userRooms.get(userId);
        if (roomId) {
            // Remove user from their specific room only
            const userIds = this.rooms.get(roomId);
            if (userIds) {
                userIds.delete(userId);
                if (userIds.size === 0) {
                    this.rooms.delete(roomId);
                }
            }
            this.userRooms.delete(userId);
        }
        this.users.delete(socketId);
    }
    getUserIdBySocketId(socketId) {
        for (const [userId, sId] of this.users.entries()) {
            if (sId === socketId) {
                return userId;
            }
        }
        return null;
    }
    constructor() {
        this.rooms = new Map();
        this.users = new Map();
        this.userRooms = new Map(); // Add this new tracking
    }
}
//# sourceMappingURL=CollaborationManager.js.map