"use client";

import React, { useState } from 'react';
import { addProduct } from "@/app/auth/callback/action";
import { Input } from './ui/input';
import { Button } from './ui/button';
import AuthModal from "./AuthModal";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";


const AddProductForm = ({ user }) => {


  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("url", url);

    const result = await addProduct(formData);

    if (result.error) {
      toast.error(result.error);
    } else {
      toast.success(result.message || "Product tracked successfully!");
      setUrl("");
    }

    setLoading(false);
  };

  const handleCronjobLocal=()=>{
    // curl.exe -X POST http://localhost:3000/api/cron/check-prices -H "Authorization: Bearer 523f2083c638ec977689c08eb11cb8aa1ce375d61c9711ae644139d630c24e06"
    const url='http://localhost:3000/api/cron/check-prices';
    fetch(url,{
      method:"POST",
      headers:{
        Authorization: "Bearer 523f2083c638ec977689c08eb11cb8aa1ce375d61c9711ae644139d630c24e06",
      }
    }).then(res=>res.json())
    .then(res=>{
      console.log('cron res:', res);
    })
    .catch(err=> console.log('err:', err))

  }
   const handleCronjobProd=()=>{
    
  }
  return (
    <div>
      <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste product URL (Amazon, Walmart, etc.)"
            className="h-12 text-base"
            required
            disabled={loading}
          />

          <Button
            type="submit"
            disabled={loading}
            className="bg-orange-500 hover:bg-orange-600 h-10 sm:h-12 px-8"
            size="lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Adding...
              </>
            ) : (
              "Track Price"
            )}
          </Button>
        </div>
      </form>

      {/* Auth Model */}

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
      {/* <div style={{display:"flex", margin:"50px", width:"300px", justifyContent:"space-between", gap:"30px"}}>
          <Button onClick={handleCronjobLocal}>run cron job localhost</Button>
          <Button onClick={handleCronjobProd}>run cron job prod</Button>
          </div> */}
    </div>
  )
}

export default AddProductForm