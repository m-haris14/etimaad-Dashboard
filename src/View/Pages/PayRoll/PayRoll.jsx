import { useState } from "react";
import PayrollTile from "../../../Component/Payroll/payrolltile";
import { HiOutlineBuildingOffice2 } from "react-icons/hi2";
import { CgProfile } from "react-icons/cg";
import { LuDownload } from "react-icons/lu";
import CompanyPayRoll from "../../../Component/Payroll/CompanyPayRoll";
import EmployeePayRoll from "../../../Component/Payroll/EmployeePayRoll";
import ImportPayroll from "../../../Component/Payroll/ImportPayroll";

const PayRoll = () => {
  const [page, setPage] = useState("main");
  return (
    <div className="flex flex-col">
      {page === "main" && (
        <>
          <div>
            <p className="text-xl font-semibold">Payroll Management</p>
            <p className="text-gray-500">Select payroll view type</p>
          </div>
          <div className="flex justify-between mt-5 p-3 gap-5">
            <PayrollTile
              text="Company Payroll"
              icon={<HiOutlineBuildingOffice2 size={40} color="white" />}
              description="View and manage payroll for entire company with filters and reports"
              brdrColor="#003366"
              color="#3366cc"
              onClick={() => setPage("company")}
            />
            <PayrollTile
              text="Employee Payroll Detail"
              icon={<CgProfile size={40} color="white" />}
              description="View and manage payroll for entire company with filters and reports"
              brdrColor="#003366"
              color="#3366cc"
              onClick={() => setPage("employee")}
            />
            <PayrollTile
              text="Employee Payroll Import"
              icon={<LuDownload size={40} color="white" />}
              description="Import, view, and selectively print employee payroll with custom filters"
              brdrColor="#228B22"
              color="#145214"
              onClick={() => setPage("import")}
            />
          </div>
        </>
      )}
      {page === "company" && <CompanyPayRoll onClick={() => setPage("main")} />}
      {page === "employee" && (
        <EmployeePayRoll onClick={() => setPage("main")} />
      )}
      {page === "import" && <ImportPayroll onClick={() => setPage("main")} />}
    </div>
  );
};

export default PayRoll;
