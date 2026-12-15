# SNHU-CS-465-Full-Stack-Development
This is my work for the CS-465 Full Stack Development class


Architecture:
•	Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).
The Travlr Getaways project used Express and Handlebars templates to generate the customer facing website. JavaScript was used to support application functionality and communication between components. The Angular single page application (SPA) provided a more interactive administrator interface that allowed users to add, edit, and delete travel packages without loading an entirely new webpage for each action.

•	Why did the backend use a NoSQL MongoDB database?
MongoDB was used because it provides a flexible way to store travel information in document-based records. It also integrates well with the JavaScript based MEAN stack and allows the application to retrieve and update the trip information through Mongoose and RESTful API.

Functionality:

•	How is JSON different from Javascript and how does JSON tie together the frontend and backend development pieces?
JavaScript is a programming language that is used to create application functionality, while JSON is a format used to store and exchange structured data. JSON allows the Express backend to send trip information to Angular through API requests. It also allows the administrator application to submit information that the back end can process and store in MongoDB.

•	Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.
One example of refactoring was converting static travel information into dynamically generated Handlebars templates. Another was separating database operations into RESTful API endpoints and Angular services. Reusable UI components such as the trip cards and editing forms and reduced duplicate code made the application easier to maintain and troubleshoot.


Testing:
•	Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.
RESTful APIs use HTTP methods such as GET, POST, PUT, and DELETE to retrieve, create, update, and remove information. Each endpoint identifies the resource the application needs to access. I used Postman and browser testing to verify API functionality including successful authentication requests and rejected unauthorized attempts. 

Reflection:
•	How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?
This course helped me to better understand how frontend applications, backend services, and databases all work together. I gained practical experience with Angular, Express, MongoDB, RESTful APIs, and authentication while improving my troubleshooting and testing skills.
