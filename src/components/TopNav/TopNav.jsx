import React from 'react'
import Css from "./TopNav.module.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faXTwitter, faLinkedin } from "@fortawesome/free-brands-svg-icons";
export default function TopNav() {
    return (
        <>
            <div className={Css["main"]}>
                <div className={Css["mainPrt"]}>

                    <div className={Css["fav"]}>
                        <FontAwesomeIcon className={Css["facebook"]} icon={faFacebook} />
                        <FontAwesomeIcon className={Css["twitter"]} icon={faXTwitter} />
                        <FontAwesomeIcon className={Css["linkedin"]} icon={faLinkedin} />
                    </div>
                    <div className={Css["contact-banner"]}>
                        <span >01 2345 65486</span>
                        <span className={Css["divider"]}></span>
                        <span >info@hishanaconsultancy.com</span>
                    </div>

                </div>
            </div>
        </>
    )
}
export { TopNav };
