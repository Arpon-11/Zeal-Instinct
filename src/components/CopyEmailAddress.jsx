import { useState } from "react";
import { motion } from "motion/react";

const CopyEmailAddress = () => {
    const[copied, setCopied] = useState(false);
    const email = "zeal.instinct@gmail.com";

    const copyToClipboard = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        },3000);
    }
  return (
    <motion.button onClick={copyToClipboard}
    whileHover={{y:-5}}
    whileTap={{scale: 1.25}}
    className="relative px-1 py-4 text-sm text-center rounded-full font-extralight
     bg-primary w-[12rem] cursor-pointer overflow-hidden">
    {copied ? (
        <motion.p className="flex items-center justify-center gap-2">
        <img src="assets/copy-done.svg" className="w-5" alt="copy icon"/>
        Email has been copied
    </motion.p> 
    ) :(   
    <motion.p className="flex items-center justify-center gap-2">
        <img src="assets/copy.svg" className="w-5" alt="copy icon"/>
        Copy Email Address
    </motion.p>
    )}
    </motion.button>

  );
};

export default CopyEmailAddress
 