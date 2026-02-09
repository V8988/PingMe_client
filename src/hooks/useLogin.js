import React from 'react';
import { useMutation,useQueryClient } from '@tanstack/react-query';
import {login} from "../lib/api.js";
import {toast} from "react-hot-toast"

const useLogin = () => {
    const queryClinet = useQueryClient();
    const {mutate,error,isPending} = useMutation({
        mutationKey:['login'],
        mutationFn:login,
        onSuccess:()=>{
            console.log("Login Success");
            queryClinet.invalidateQueries({queryKey:['authUser']});
            toast.success("Login Success");
        }
    });
  return {mutate,error,isPending};
}

export default useLogin