const enquiryModel = require("../../models/enquiry.model");
let enquiryInsert = (req,res)=>{
    let {name,email,phone,message} = req.body;
    

    let enquiry = new enquiryModel({
        name,
        email,     // key and value have same name  in the body and model
        phone,
        message,
    });

    enquiry.save().then(()=>{
        res.send({ status :1,message:"Enquiry saved successfully"});

    }).catch((error)=>{
        res.send({ status :0,message:"Error while saving enquiry",error});
    })
   
    
}
let enquiryList = async (req,res) =>{
    let enquiry = await enquiryModel.find();
    res.send({status:1,enquiryList:enquiry})
  }

let enquirydelete = async (req,res) =>{
    let enId = req.params.id;
    let enquiry = await enquiryModel.deleteOne({_id:enId});
    res.send({status:1,message:"Enquiry deleted successfully",enquiry})
  }

let enquirysingleRow = async (req,res)=>{
    let enId = req.params.id;
    let enquiry = await enquiryModel.findOne({_id:enId});
    res.send({status:1,enquiry})

}

let  enquiryUpdate = async (req,res) =>{
    let enquiryId = req.params.id;
    let {name,email,phone,message} = req.body;
    

    let UpdateObj = {
        name,
        email,     // key and value have same name  in the body and model
        phone,
        message,
    };
    let UpdateRes = await enquiryModel.updateOne({_id:enquiryId},UpdateObj);
     res.send({status:1,message:"Enquiry updated successfully",UpdateRes})
}

module.exports = {enquiryInsert,enquiryList,enquirydelete,enquirysingleRow,enquiryUpdate};

