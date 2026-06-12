import { createContext, useState, useEffect } from "react";

export const ClinicContext = createContext();

function ClinicProvider({ children }) {

  const [appointments, setAppointments] = useState(() => {
    const savedAppointments =
      localStorage.getItem("appointments");

    return savedAppointments
      ? JSON.parse(savedAppointments)
      : [];
  });

const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "appointments",
      JSON.stringify(appointments)
    );
  }, [appointments]);

  const addAppointment = (appointment) => {
    setAppointments((prev) => [
      ...prev,
      appointment,
    ]);
  };

  return (
    <ClinicContext.Provider
      value={{
        appointments,
        addAppointment,
        isLoggedIn,
        setIsLoggedIn,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
}

export default ClinicProvider;