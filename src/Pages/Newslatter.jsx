import React from "react";
function Newslatter() {
  return (
    <div className="h-[50vh] w-[100%] flex flex-col justify-center items-center mb-[60px]">
      <h1 className="mt-20 mb-10 text-4xl font-normal -tracking-[-5px] leading-[1px] text-center uppercase">
        Newslatter
      </h1>

      <p className="text-[#252525ab] font-[500] text-center">
        Sign up to get notified and Get
        <span className="font-bold text-[#141414]"> 5% OFF</span> when you
        subscribe to our newsletter.
      </p>
      <form className="mt-[20px] flex flex-col gap-2 justify-center items-center text-center sm:flex-row ">
        <input
          required
          text="email"
          placeholder="E-mail"
          className="border border-[#0000009b]  pr-8 w-[320px] h-[40px] text-[16px] pl-4"
        />
        <button
          type="submit"
          className=" border-[1.5px] outline-none border-[#0000009b]  text-[17px] pl-[10px] ml-3 bg-black text-white w-[200px] h-[40px] text-center"
        >
          
          SUBSCRIBE
        </button>
      </form>
    </div>
  );
}

export default Newslatter;
