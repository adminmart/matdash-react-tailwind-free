import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import product1 from "/src/assets/images/products/dash-prd-1.jpg";
import product2 from "/src/assets/images/products/dash-prd-2.jpg";
import product3 from "/src/assets/images/products/dash-prd-3.jpg";
import product4 from "/src/assets/images/products/dash-prd-4.jpg";
// @ts-ignore
import SimpleBar from "simplebar-react";


const ProductRevenue = () => {
  const ProductTableData = [
    {
      img: product1,
      name: "Minecraf App",
      seller: "Jason Roy",
      process: "73.2%",
      statuscolor: "text-success",
      statusbg: "bg-lightsuccess",
      statustext: "Low",
    },
    {
      img: product2,
      name: "Web App Project",
      seller: "Mathew Flintoff",
      process: "73.2%",
      statuscolor: "text-warning",
      statusbg: "bg-lightwarning",
      statustext: "Medium",
    },
    {
      img: product3,
      name: "Modernize Dashboard",
      seller: "Anil Kumar",
      process: "73.2%",
      statuscolor: "text-secondary",
      statusbg: "bg-lightsecondary",
      statustext: "Very High",
    },
    {
      img: product4,
      name: "Dashboard Co",
      seller: "George Cruize",
      process: "73.2%",
      statuscolor: "text-error",
      statusbg: "bg-lighterror",
      statustext: "High",
    },
  ];

  return (
    <>
      <div className="rounded-xl dark:shadow-dark-md shadow-md bg-white dark:bg-darkgray pt-6 px-0 relative w-full wrap-break-word">
        <div className="px-6">
          <h5 className="card-title mb-6">Revenue by Product</h5>
        </div>
        <SimpleBar className="max-h-[450px]">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="border-b">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="ps-6 font-semibold py-4 text-dark dark:text-white capitalize">Assigned</TableHead>
                  <TableHead className="font-semibold py-4 text-dark dark:text-white capitalize">Progress</TableHead>
                  <TableHead className="font-semibold py-4 text-dark dark:text-white capitalize">Priority</TableHead>
                  <TableHead className="font-semibold py-4 text-dark dark:text-white capitalize">Budget</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ProductTableData.map((item, index) => (
                  <TableRow key={index} className="hover:bg-hover border-b! border-border!">
                    <TableCell className="whitespace-nowrap p-4 ps-6">
                      <div className="flex gap-3 items-center">
                        <img
                          src={item.img}
                          alt="icon"
                          className="h-[60px] w-[60px] rounded-md"
                        />
                        <div className="truncat line-clamp-2 sm:text-wrap max-w-56">
                          <h6 className="text-sm">{item.name}</h6>
                          <p className="text-xs ">{item.seller}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="me-5">
                        <p className="text-base">{item.process}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={`${item.statusbg} ${item.statuscolor} border-none rounded-sm px-2.5 py-1 text-xs font-medium`}>
                        {item.statustext}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <h4 className="text-dark dark:text-white">$3.5k</h4>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </SimpleBar>
      </div>
    </>
  );
};

export default ProductRevenue;
