let express = require('express');

const {enquiryInsert, enquiryList,enquirydelete,enquirysingleRow,enquiryUpdate} = require('../../controllers/web/enquirycontroller');
let enquiryRouter = express.Router();

enquiryRouter.post("/insert", enquiryInsert)
enquiryRouter.get("/view", enquiryList)
enquiryRouter.delete("/delete/:id", enquirydelete)
enquiryRouter.get("/single/:id", enquirysingleRow)
enquiryRouter.put("/update/:id", enquiryUpdate)


module.exports = enquiryRouter;
