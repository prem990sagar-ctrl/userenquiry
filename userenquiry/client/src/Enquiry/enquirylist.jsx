import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

export default function EnquiryList({
  data,
  getAllenquiry,
  Swal,
  setFormData,
}) {
  let deleteRow = (delid) => {
    Swal.fire({
      title: "Do you want to delete the Data?",

      showCancelButton: true,
      confirmButtonText: "Delete",
      denyButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:8000/api/website/enquiry/delete/${delid}`)
          .then((res) => {
            toast.success("Enquiry Delete Successfully");
            getAllenquiry();
          });

        Swal.fire("Saved!", "", "success");
      } else {
        result.isDenied;
        Swal.fire("Changes are not saved", "", "info");
      }
    });
  };
  let editRow = (editid) => {
    axios
      .get(`http://localhost:8000/api/website/enquiry/single/${editid}`)
      .then((res) => {
        let data = res.data.enquiry;
        console.log("single enquiry",data)
        setFormData({
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
          _id: data._id,
        });
        
      }) 
      .catch((error) => {
        console.log("Edit error:",error)
      })
  };
  return (
    <div className="bg-gray-200 p-4">
      <h2 className="text-[20px] font-bold mb-4"> Enquiry List</h2>
      <div className="overflow-x-auto">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeadCell>Sr. Number</TableHeadCell>
              <TableHeadCell>Name</TableHeadCell>
              <TableHeadCell>Email</TableHeadCell>
              <TableHeadCell>Phone</TableHeadCell>
              <TableHeadCell>Message</TableHeadCell>
              
              <TableHeadCell>
                <span className="sr-only">Delete</span>
              </TableHeadCell>
              <TableHeadCell>
                <span className="sr-only">Edit</span>
              </TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody className="divide-y">
            {data.length >= 1 ? (
              data.map((item, index) => {
                return (
                  <TableRow
                    key={index}
                    className="bg-white dark:border-gray-400 dark:bg-gray-700"
                  >
                    <TableCell> {index + 1}</TableCell>
                    <TableCell> {item.name}</TableCell>
                    <TableCell> {item.email}</TableCell>
                    <TableCell> {item.phone}</TableCell>
                    <TableCell> {item.message}</TableCell>
                    <TableCell>
                      <button
                        onClick={() => deleteRow(item._id)}
                        className="bg-red-500 text-white px-4 py-1 rounded-md"
                      >
                        Delete
                      </button>
                    </TableCell>
                    <TableCell>
                      <button
                        onClick={() => editRow(item._id)}
                        className="bg-blue-500 text-white px-4 py-1 rounded-md"
                      >
                        Edit
                      </button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell colSpan={7} className="text-center">
                  No Data found{" "}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
