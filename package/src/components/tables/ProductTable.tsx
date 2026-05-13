import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress, ProgressTrack, ProgressIndicator } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { Icon } from "@iconify/react";

import product1 from "/src/assets/images/products/dash-prd-1.jpg";
import product2 from "/src/assets/images/products/dash-prd-2.jpg";
import product3 from "/src/assets/images/products/dash-prd-3.jpg";
import product4 from "/src/assets/images/products/dash-prd-4.jpg";

const ProductTable = () => {
  const ProductTableData = [
    {
      img: product1,
      name: "iPhone 13 pro max-Pacific Blue-128GB storage",
      payment: "$180",
      paymentstatus: "Partially paid",
      process: 45,
      processcolor: "bg-warning",
      statuscolor: "secondary",
      statustext: "Confirmed",
    },
    {
      img: product2,
      name: "Apple MacBook Pro 13 inch-M1-8/256GB-space",
      payment: "$120",
      paymentstatus: "Full paid",
      process: 100,
      processcolor: "bg-success",
      statuscolor: "success",
      statustext: "Confirmed",
    },
    {
      img: product3,
      name: "PlayStation 5 DualSense Wireless Controller",
      payment: "$120",
      paymentstatus: "Cancelled",
      process: 100,
      processcolor: "bg-error",
      statuscolor: "error",
      statustext: "Cancelled",
    },
    {
      img: product4,
      name: "Amazon Basics Mesh, Mid-Back, Swivel Office",
      payment: "$120",
      paymentstatus: "Partially paid",
      process: 45,
      processcolor: "bg-warning",
      statuscolor: "secondary",
      statustext: "Confirmed",
    },
  ];

  /*Table Action*/
  const tableActionData = [
    {
      icon: "solar:add-circle-outline",
      listtitle: "Add",
    },
    {
      icon: "solar:pen-new-square-broken",
      listtitle: "Edit",
    },
    {
      icon: "solar:trash-bin-minimalistic-outline",
      listtitle: "Delete",
    },
  ];

  return (
    <>
      <div className="rounded-xl dark:shadow-dark-md shadow-md bg-white dark:bg-darkgray p-6  relative w-full wrap-break-word">
        <h5 className="card-title">Table</h5>
        <div className="mt-3">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="border-b border-ld">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="ps-6 font-semibold py-4 text-dark dark:text-white capitalize">Products</TableHead>
                    <TableHead className="font-semibold py-4 text-dark dark:text-white capitalize">Payment</TableHead>
                    <TableHead className="font-semibold py-4 text-dark dark:text-white capitalize">Status</TableHead>
                    <TableHead className="font-semibold py-4 text-dark dark:text-white capitalize"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ProductTableData.map((item, index) => (
                    <TableRow key={index} className="border-none hover:bg-hover">
                      <TableCell className="whitespace-nowrap ps-6">
                        <div className="flex gap-3 items-center">
                          <img
                            src={item.img}
                            alt="icon"
                            className="h-[60px] w-[60px] rounded-md"
                          />
                          <div className="truncat line-clamp-2 sm:text-wrap max-w-56">
                            <h6 className="text-sm">{item.name}</h6>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <h5 className="text-base text-wrap text-dark dark:text-white">
                          {item.payment}
                          <span className="text-dark opacity-70">
                            <span className="mx-1">/</span>499
                          </span>
                        </h5>
                        <div className="text-sm font-medium text-dark opacity-70 mb-2 text-wrap">
                          {item.paymentstatus}
                        </div>
                        <div className="me-5">
                          <Progress value={item.process}>
                            <ProgressTrack className="h-1 bg-gray-200 dark:bg-gray-700">
                              <ProgressIndicator className={`${item.processcolor}`} />
                            </ProgressTrack>
                          </Progress>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className={`bg-light${item.statuscolor} text-${item.statuscolor} border-none rounded-sm px-2.5 py-1 text-xs font-medium`}
                        >
                          {item.statustext}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger render={
                            <span className="h-9 w-9 flex justify-center items-center rounded-full hover:bg-lightprimary hover:text-primary cursor-pointer" />
                          }>
                              <HiOutlineDotsVertical size={22} />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-32">
                            {tableActionData.map((items, index) => (
                              <DropdownMenuItem key={index} render={
                                <div className="flex gap-3 cursor-pointer" />
                              }>
                                <Icon icon={`${items.icon}`} height={18} />
                                <span>{items.listtitle}</span>
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
        </div>
      </div>
    </>
  );
};

export  {ProductTable};
