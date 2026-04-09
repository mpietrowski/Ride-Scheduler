# Ride Scheduler Database Schema

Michael Pietrowski

rideScheduler.db

Table: rides

columns: id, firstName, lastName, phoneNumber, pickupAddress, pickupCity, pickupState, pickupZip, pickupDate, pickupTime, wheelchair, needsAssistance, hasAide, destinationAddress, destinationCity, destinationState, destinationZip;

JSON format

{
id: int,
firstName: string,
lastName: string,
phoneNumber: string,
pickupAddress: string,
pickupCity: string,
pickupState: string,
pickupZip: int,
pickupDate: string,
pickupTime: string,
wheelchair: int,
needsAssistance: int,
hasAide: int,
destinationAddress: string,
destinationCity: string,
destinationState: string,
destinationZip: int
}