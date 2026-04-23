Michael Pietrowski

rideScheduler.db

Table: users

columns: id, username, password, role, isActive;

JSON format

{
id: int,
username: string,
password: string,
role: string,
isActive: int
}

Table: rider_profiles

columns: id, userId, firstName, lastName, phoneNumber, wheelchair, needsAssistance, hasAide, notes;

JSON format

{
id: int,
userId: int,
firstName: string,
lastName: string,
phoneNumber: string,
wheelchair: int,
needsAssistance: int,
hasAide: int,
notes: string
}

Table: rides

columns: id, userId, firstName, lastName, phoneNumber, pickupAddress, pickupCity, pickupState, pickupZip, pickupDate, pickupTime, wheelchair, needsAssistance, hasAide, destinationAddress, destinationCity, destinationState, destinationZip, status, approvalNotes, deniedReason, cancelledBy, paymentMethod, paymentStatus, createdAt, updatedAt;

JSON format

{
id: int,
userId: int,
firstName: string,
lastName: string,
phoneNumber: string,
pickupAddress: string,
pickupCity: string,
pickupState: string,
pickupZip: string,
pickupDate: string,
pickupTime: string,
wheelchair: int,
needsAssistance: int,
hasAide: int,
destinationAddress: string,
destinationCity: string,
destinationState: string,
destinationZip: string,
status: string,
approvalNotes: string,
deniedReason: string,
cancelledBy: string,
paymentMethod: string,
paymentStatus: string,
createdAt: string,
updatedAt: string
}

Table: notifications

columns: id, userId, rideId, message, isRead, createdAt;

JSON format

{
id: int,
userId: int,
rideId: int,
message: string,
isRead: int,
createdAt: string
}