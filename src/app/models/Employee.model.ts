export class EmployeeModel {

    employeeId: number;
  name: string;
  contactNo: string;
  email: string;
  city: string;
  state: string;
  pinCode: string;
  altContactNo: string;
  address: string;
  designationId: number;
  createdDate: Date;
  modifiedDate: Date;
  role: string;


    constructor(){
    this.employeeId = 0;
    this.name = '';
    this.contactNo ='';
    this.email = '';
    this.city = '';
    this.state ='';
    this.pinCode = '';
    this.altContactNo ='';
    this.address = '';
    this.designationId =0;
    this.createdDate =  new Date();
    this.modifiedDate = new Date();
    this.role = '';
    }
}