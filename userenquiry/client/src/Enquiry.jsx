import React, { useEffect, useState } from "react";
import EnquiryList from "./Enquiry/enquirylist";
import { ToastContainer, toast } from "react-toastify";
import Swal from 'sweetalert2/dist/sweetalert2.js'

// only import what you want to use
import {
  Button,
  Checkbox,
  FileInput,
  Label,
  Radio,
  RangeSlider,
  Select,
  Textarea,
  TextInput,
  ToggleSwitch,
} from "flowbite-react";
import axios from "axios";

export default function Enquiry() {
  let [enquiryList, setEnquiryList] = useState([]);

  let [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    _id:''
  });


  
  let saveEnquiry = (e) => {
    e.preventDefault();

    // let formData = {
    //   name:e.target.name.value,
    //   email:e.target.email.value,
    //   phone:e.target.phone.value,
    //   message:e.target.message.value,
    // }
      if(formData._id){
           axios.put(`http://localhost:8000/api/website/enquiry/update/${formData._id}`,formData)
           .then((res) =>{ 
            toast.success("Enquiry Update successfully");
           setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        })
        getAllenquiry()
        }) 

      }else{
    axios
      .post("http://localhost:8000/api/website/enquiry/insert", formData)
      .then((res) => {
        console.log(res.data);
        toast.success("Enquiry saved successfully");

        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        })
        getAllenquiry()
      });
    }
  };

  let getAllenquiry = () => {
    axios.get("http://localhost:8000/api/website/enquiry/view")
      .then((res) => {
        return res.data;
      })
      .then((finalData) => {
        if (finalData.status === 1) {
          setEnquiryList(finalData.enquiryList);
        }
      });
  };

  let getValue = (e) => {
    let inputName = e.target.name;
    let inputValue = e.target.value;
    let oldData = { ...formData };

    oldData[inputName] = inputValue;
    setFormData(oldData);
  };

  useEffect(() => {
    getAllenquiry();
  }, []);

 


  return (
    <div>
      <ToastContainer />

      <h1 className="text-[40px] text-center py-6 font-bold "> User enquiry</h1>

      <div className=" grid grid-cols-[30%_auto] gap-10">
        <div className="bg-gray-200 p-4">
          <h2 className="text-[20px] font-bold"> Enquiry Form</h2>
          <form action="" onSubmit={saveEnquiry}>
            <div className="py-3">
              <Label htmlFor="name">Your Name</Label>
              <TextInput
                value={formData.name}
                onChange={getValue}
                type="text"
                name="name"
                placeholder="Enter your Name"
                required
              />
            </div>
            <div className="py-3">
              <Label htmlFor="email">Your Email</Label>
              <TextInput
                value={formData.email}
                onChange={getValue}
                type="email"
                name="email"
                placeholder="Enter your Email"
                required
              />
            </div>
            <div className="py-3">
              <Label htmlFor="phone">Your Phone number</Label>
              <TextInput
                value={formData.phone}
                onChange={getValue}
                type="text"
                name="phone"
                placeholder="Enter your phone"
                required
              />
            </div>
            <div className="py-3">
              <Label htmlFor="message">Your Name</Label>
              <Textarea
                value={formData.message}
                onChange={getValue}
                name="message"
                placeholder="Message..."
                required
                rows={4}
              />
            </div>
            <div className="py-3">
              <Button type="submit" className="w-[100%]">
                {formData._id ? 'Update' : 'Save'}
              </Button>
            </div>
          </form>
        </div>

        <EnquiryList data={enquiryList} getAllenquiry={getAllenquiry} Swal={Swal}  setFormData ={setFormData}/>
      </div>
    </div>
  );
}
