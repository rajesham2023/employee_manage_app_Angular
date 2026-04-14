export class DepartmentModel{
    departmentId: number;
    name: string;
    isActive: boolean;

    constructor(){
        this.departmentId=0;
        this.name="";
        this.isActive=false
    }
}