const Employee = require('../models/Employee');
const ActivityService = require('../services/activityService');
const { success, error } = require('../utils/response');
const Joi = require('joi');

const employeeSchema = Joi.object({
  user: Joi.string().required(),
  dob: Joi.date().optional(),
  gender: Joi.string().valid('Male', 'Female', 'Other').required(),
  address: Joi.string().required(),
  position: Joi.string().required(),
  emergencyContact: Joi.object({
    name: Joi.string().required(),
    relation: Joi.string().required(),
    phone: Joi.string().required(),
  }).required(),
  documents: Joi.array().optional(),
});

module.exports = {
  async list(req, res) {
    try {
      const employees = await Employee.find().populate('user', 'Names phoneNumber');
      
      // Log the activity
      await ActivityService.logUserActivity(
        req.user._id,
        'LIST_EMPLOYEES',
        'Employee',
        null,
        { count: employees.length },
        req.ip
      );
      
      return success(res, employees, 'List of employees');
    } catch (err) {
      return error(res, 'Error fetching employees', 500, err);
    }
  },
  
  async get(req, res) {
    try {
      const employee = await Employee.findById(req.params.id).populate('user', 'Names phoneNumber');
      if (!employee) return error(res, 'Employee not found', 404);
      
      // Log the activity
      await ActivityService.logEmployeeActivity(
        req.user._id,
        'VIEW_EMPLOYEE',
        req.params.id,
        { employeeName: employee.user?.Names },
        req.ip
      );
      
      return success(res, employee, 'Employee found');
    } catch (err) {
      return error(res, 'Error fetching employee', 500, err);
    }
  },
  
  async create(req, res) {
    try {
      const { error: validationError } = employeeSchema.validate(req.body);
      if (validationError) return error(res, validationError.details[0].message, 400);
      
      const employee = new Employee(req.body);
      await employee.save();
      
      // Log the activity
      await ActivityService.logEmployeeActivity(
        req.user._id,
        'CREATE_EMPLOYEE',
        employee._id,
        { 
          position: employee.position,
          gender: employee.gender,
          address: employee.address
        },
        req.ip
      );
      
      return success(res, employee, 'Employee created', 201);
    } catch (err) {
      return error(res, 'Error creating employee', 500, err);
    }
  },
  
  async update(req, res) {
    try {
      const { error: validationError } = employeeSchema.validate(req.body);
      if (validationError) return error(res, validationError.details[0].message, 400);
      
      const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!employee) return error(res, 'Employee not found', 404);
      
      // Log the activity
      await ActivityService.logEmployeeActivity(
        req.user._id,
        'UPDATE_EMPLOYEE',
        req.params.id,
        { 
          updatedFields: Object.keys(req.body),
          position: employee.position
        },
        req.ip
      );
      
      return success(res, employee, 'Employee updated');
    } catch (err) {
      return error(res, 'Error updating employee', 500, err);
    }
  },
  
  async delete(req, res) {
    try {
      const employee = await Employee.findById(req.params.id);
      if (!employee) return error(res, 'Employee not found', 404);
      
      // Log the activity before deletion
      await ActivityService.logEmployeeActivity(
        req.user._id,
        'DELETE_EMPLOYEE',
        req.params.id,
        { 
          employeeName: employee.user?.Names,
          position: employee.position
        },
        req.ip
      );
      
      await Employee.findByIdAndDelete(req.params.id);
      return success(res, null, 'Employee deleted');
    } catch (err) {
      return error(res, 'Error deleting employee', 500, err);
    }
  },
  
  async uploadDocuments(req, res) {
    try {
      const employee = await Employee.findById(req.params.id);
      if (!employee) return error(res, 'Employee not found', 404);
      
      if (!req.files || req.files.length === 0) {
        return error(res, 'No documents uploaded', 400);
      }
      
      const documentCount = req.files.length;
      req.files.forEach(file => {
        employee.documents.push({
          type: file.mimetype,
          fileUrl: file.path,
          expiryDate: null,
        });
      });
      
      await employee.save();
      
      // Log the activity
      await ActivityService.logEmployeeActivity(
        req.user._id,
        'UPLOAD_DOCUMENTS',
        req.params.id,
        { 
          documentCount,
          documentTypes: req.files.map(file => file.mimetype)
        },
        req.ip
      );
      
      return success(res, employee.documents, 'Documents uploaded');
    } catch (err) {
      return error(res, 'Error uploading documents', 500, err);
    }
  },
  
  async listDocuments(req, res) {
    try {
      const employee = await Employee.findById(req.params.id);
      if (!employee) return error(res, 'Employee not found', 404);
      
      // Log the activity
      await ActivityService.logEmployeeActivity(
        req.user._id,
        'VIEW_DOCUMENTS',
        req.params.id,
        { documentCount: employee.documents.length },
        req.ip
      );
      
      return success(res, employee.documents, 'List of documents');
    } catch (err) {
      return error(res, 'Error fetching documents', 500, err);
    }
  },
}; 