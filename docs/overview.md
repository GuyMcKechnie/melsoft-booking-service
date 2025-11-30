## **Project Overview: Full-Stack Booking & Reservation System**

This project challenges students to build both a modern, interactive front-end and a functional back-end API capable of managing resources.

### **Core Objectives**

-   **Front-End (React & Tailwind):** Create a professional user interface for viewing resource availability, selecting a time slot, and submitting a reservation.
-   **Back-End (Node.js & Express):** Build a RESTful API that manages reservation data and validates booking requests..

---

### **Technology Stack**

| Component        | Technology            | Purpose                                                                     |
| :--------------- | :-------------------- | :-------------------------------------------------------------------------- |
| **Front-End**    | **React**             | Component-based UI and state management.                                    |
| **Styling**      | **Tailwind CSS**      | Utility-first framework for rapid, professional styling and responsiveness. |
| **Back-End API** | **Node.js / Express** | Server-side environment and API routing.                                    |
| **Data Storage** | **In-memory Array**   | Simple storage for bookings (no database setup required).                   |

### **API Endpoints & Logic**

The back-end API must handle the following routes and complex logic:

| HTTP Method | Route                         | Description                                                                                              |
| :---------- | :---------------------------- | :------------------------------------------------------------------------------------------------------- |
| GET         | /api/slots                    | Returns all currently **available** time slots for a given resource and date.                            |
| POST        | /api/bookings                 | Creates a new reservation. Requires **conflict detection logic** before saving.                          |
| GET         | /api/bookings/:date/:resource | Retrieves all confirmed reservations for a specific date and resource (e.g., Table 5 or Meeting Room A). |
| DELETE      | /api/bookings/:id             | **Cancels** a specific booking by its unique ID.                                                         |

####

### **Front-End Features (React & Tailwind)**

The React application will be component-driven and styled entirely with Tailwind CSS.

-   **Resource Selector:** A component (dropdown or tabs) to select the resource (e.g., "Table," "Room," "Appointment Type").
-   **Date Picker:** A component to select the desired date.
-   **Availability View:** Displays the results from the GET /api/slots endpoint as clickable time buttons.
-   **Booking Form:** A modal or section to collect user details (name, email) after a time slot is selected.
-   **Reservation List:** A simple view to display and manage existing bookings (calling the DELETE endpoint).

### **Industry Relevance**

This project is highly relevant for showing competence in managing a fundamental business operation. Students will gain experience with:

-   **Complex Data Validation:** Handling time formats and temporal data on both the client and server sides.
-   **Full-Stack Workflow:** The complete cycle of UI interaction:

1. API request
2. Server validation
3. Data update
4. UI refresh.

---

### **Next Steps for Students**

1. Set up the **Node.js/Express** server and define the base booking array data structure.
2. Set up the **React and Tailwind** project structure.
3. Build the **GET /api/slots** logic and display the results in the React front-end.
