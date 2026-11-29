import {Router} from "express";
import { registerUser, loginUser, logoutUser, refreshAccessToken, changeCurrentPassword , getCurrentUser, updateAccountDetails, updateUserAvatar, getWatchHistory, getUserChannelProfile, updateUserCoverImage} from "../controllers/user.controller.js";

import { verifiedJWT } from "../middlewares/auth.middleware.js"


import {upload} from "../middlewares/multer.middleware.js";

const router = Router()

router.route("/register").post(
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },
        {
            name: "coverImage",
            maxCount: 1
        }
    ]),
    registerUser)

router.route("/login").post(loginUser)

// Secured routes

router.route("/refresh-token").post(/*verifiedJWT, */refreshAccessToken)

router.route("/logout").post(verifiedJWT, logoutUser)

router.route("/change-password").post(verifiedJWT, changeCurrentPassword)

router.route("/current-user").get(verifiedJWT, getCurrentUser)

router.route("/update-account").patch(verifiedJWT, updateAccountDetails)

router.route("/avatar").patch(verifiedJWT, upload.single("avatar"), updateUserAvatar)

router.route("/cover-image").patch(verifiedJWT, upload.single("coverImage"), updateUserCoverImage)

router.route
("/c/:username").get(verifiedJWT, getUserChannelProfile)

router.route("/history").get(verifiedJWT, getWatchHistory)

export default router