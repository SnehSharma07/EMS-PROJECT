// const employees = require("../data/employees");


// // GET ALL EMPLOYEES

// const getAllEmployees = (req, res) => {

//   res.status(200).json(employees);

// };


// // GET SINGLE EMPLOYEE

// const getEmployeeById = (req, res) => {

//   const id = Number(req.params.id);

//   const employee = employees.find(
//     emp => emp.id === id
//   );

//   if (!employee) {
//     return res.status(404).json({
//       message: "Employee Not Found"
//     });
//   }

//   res.status(200).json(employee);

// };


// // ADD EMPLOYEE

// const addEmployee = (req, res) => {

//   const { name, department, salary } = req.body;

//   const newEmployee = {
//     id: employees.length + 1,
//     name,
//     department,
//     salary
//   };

//   employees.push(newEmployee);

//   res.status(201).json({
//     message: "Employee Added Successfully",
//     employee: newEmployee
//   });

// };


// // UPDATE EMPLOYEE

// const updateEmployee = (req, res) => {

//   const id = Number(req.params.id);

//   const employee = employees.find(
//     emp => emp.id === id
//   );

//   if (!employee) {
//     return res.status(404).json({
//       message: "Employee Not Found"
//     });
//   }

//   employee.name =
//     req.body.name || employee.name;

//   employee.department =
//     req.body.department || employee.department;

//   employee.salary =
//     req.body.salary || employee.salary;

//   res.status(200).json({
//     message: "Employee Updated Successfully",
//     employee
//   });

// };


// // DELETE EMPLOYEE

// const deleteEmployee = (req, res) => {

//   const id = Number(req.params.id);

//   const index = employees.findIndex(
//     emp => emp.id === id
//   );

//   if (index === -1) {
//     return res.status(404).json({
//       message: "Employee Not Found"
//     });
//   }

//   employees.splice(index, 1);

//   res.status(200).json({
//     message: "Employee Deleted Successfully"
//   });

// };


const Employee = require("../model/employeeSchema");

const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).json(employees);
  } catch (error) {
    console.error("Error fetching employees:", error);
    res.status(500).json({ message: "Unable to retrieve employees." });
  }
};

const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee Not Found" });
    }
    res.status(200).json(employee);
  } catch (error) {
    console.error("Error fetching employee:", error);
    res.status(500).json({ message: "Unable to retrieve employee." });
  }
};

const addEmployee = async (req, res) => {
  try {
    const { name, department, salary } = req.body;
    const newEmployee = new Employee({ name, department, salary });
    const savedEmployee = await newEmployee.save();
    res.status(201).json({
      message: "Employee Added Successfully",
      employee: savedEmployee,
    });
  } catch (error) {
    console.error("Error adding employee:", error);
    res.status(500).json({ message: "Unable to add employee." });
  }
};

const updateEmployee = async (req, res) => {
  try {
    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        department: req.body.department,
        salary: req.body.salary,
      },
      { new: true, runValidators: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({ message: "Employee Not Found" });
    }

    res.status(200).json({
      message: "Employee Updated Successfully",
      employee: updatedEmployee,
    });
  } catch (error) {
    console.error("Error updating employee:", error);
    res.status(500).json({ message: "Unable to update employee." });
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);
    if (!deletedEmployee) {
      return res.status(404).json({ message: "Employee Not Found" });
    }
    res.status(200).json({ message: "Employee Deleted Successfully" });
  } catch (error) {
    console.error("Error deleting employee:", error);
    res.status(500).json({ message: "Unable to delete employee." });
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
};
