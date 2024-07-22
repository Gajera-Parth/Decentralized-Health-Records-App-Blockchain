// SPDX-License-Identifier: MIT
pragma solidity >=0.8.2 <0.9.0;

contract AppointmentManager {
    // Structure to represent an appointment
    struct Appointment {
        string id;
        string name;
        string email;
        string phone;
        string time;
        string doctor;
        string reason;
    }
    
    // Mapping from doctor's name to an array of appointments
    mapping(string => Appointment[]) private doctorAppointments;

    // Event to log when a new appointment is added
    event AppointmentAdded(string doctor, string id, string name, string time);

    // Function to add a new appointment
    function addAppointment(
        string memory _id,
        string memory _name,
        string memory _email,
        string memory _phone,
        string memory _time,
        string memory _doctor,
        string memory _reason
    ) public {
        Appointment memory newAppointment = Appointment({
            id: _id,
            name: _name,
            email: _email,
            phone: _phone,
            time: _time,
            doctor: _doctor,
            reason: _reason
        });

        // Add the appointment to the doctor's list
        doctorAppointments[_doctor].push(newAppointment);

        // Emit an event
        emit AppointmentAdded(_doctor, _id, _name, _time);
    }

    function getAppointmentsByDoctor(string memory _doctor) public view returns (Appointment[] memory) {
        return doctorAppointments[_doctor];
    }

}
