const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

const listingController = require("../controllers/listing.js");
const { index } = require("../controllers/listing.js");
const multer = require("multer");
const {storage} = require("../clodConfig.js");
const upload = multer({storage});


router 
//create route 
.route("/")
// index
.get( validateListing, wrapAsync(listingController.index))
// create 
.post( isLoggedIn, 
    upload.single("listing[image]"),
     validateListing,
     wrapAsync(listingController.createListing)
);


//new route
router.get("/new",isLoggedIn,listingController.renderNewForm);

 
router
.route("/:id")
//show route
.get( wrapAsync(listingController.showListing))
//update route
.put( isLoggedIn, isOwner,   upload.single("listing[image]"), wrapAsync(listingController.updateListing))
//delete route
.delete( isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));



//edit route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.editListing)
);





 

module.exports = router;