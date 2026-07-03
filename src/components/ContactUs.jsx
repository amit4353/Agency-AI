import React, { useState } from 'react'
import Title from './Title'
import assets from '../assets/assets'
import emailjs from "@emailjs/browser";

const ContactUs = () => {

    const [input, setInput] = useState('');
    const [email, setEmail] = useState('');
    const [field, setField] = useState('');

    const [loading, setLoading] = useState(false);


    const formHandler = async (e) => {
        setLoading(true);
        e.preventDefault();

        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    name: input,
                    email: email,
                    message: field,
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );

            alert("Message sent successfully!");

            setInput("");
            setEmail("");
            setField("");
        } catch (error) {
            console.error("EmailJS Error:", error);
            alert("Failed to send message.");
        } finally {
            setLoading(false);
        }
    };



    return (
        <div id='contact-us' className='relative flex flex-col items-center px-4 gap-7 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
            <Title title='Reach out to us' desc="Ready to grow you brand? let's connect and build something exceptional together." />

            <div className=" w-full flex justify-center ">
                <form className=' w-3/5 flex justify-center flex-col  mt-10 dark:text-white' onSubmit={formHandler}>
                    <div className="flex justify-between w-full   max-md:flex-col">
                        <label htmlFor="name" className='lg:w-1/2 xl:w-1/2  pr-3 max-md:pr-0 max:md:w-full text-gray-500 text-sm flex flex-col gap-3  md:w-full'> Your name
                            <div className="border cursor-text border-gray-300 rounded-lg flex h-10 items-center p-2 w-full ">
                                <img src={assets.person_icon} alt="" className='h-5 opacity-50' />
                                <input type="text" required name="username" id="name" placeholder='Enter your name' className='outline-none pl-3 h-4 dark:text-white' value={input} onChange={(e) => {
                                    setInput(e.target.value);
                                }} />
                            </div>
                        </label>

                        <label htmlFor="email" className='lg:w-1/2 xl:w-1/2  pl-3 max-md:pl-0 max:md:w-full max-md:mt-5 text-gray-500 text-sm flex flex-col gap-3 md:w-full'> Email id
                            <div className="border cursor-text border-gray-300 rounded-lg flex h-10 items-center p-2">
                                <img src={assets.email_icon} alt="" className='h-5 opacity-50' />
                                <input type="email" name='email' required id='email' placeholder='Enter your email' className='outline-none pl-3 h-4 dark:text-white' value={email} onChange={(e) => {
                                    setEmail(e.target.value);
                                }} />
                            </div>
                        </label>
                    </div>

                    <label htmlFor="message" className='mt-5 text-gray-500 text-sm'>Message<br />
                        <textarea type="text" required name='message' id='message' rows={6} placeholder='Enter your message' className='mt-3 border-gray-300 border rounded-lg h-l30 w-full text-sm p-3 outline-none dark:text-white' value={field}
                            onChange={(e) => {
                                setField(e.target.value);
                            }}
                        />
                    </label>

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-10 hover:scale-103 duration-300 bg-primary text-white py-2 px-8 w-32 rounded cursor-pointer text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {loading ? "Sending..." : "Submit"}
                        {!loading && (
                            <img src={assets.arrow_icon} width={14} alt="Arrow" />
                        )}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default ContactUs

