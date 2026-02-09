import React from 'react'
import {onboarding} from "../lib/api.js";
import { useMutation,useQueryClient } from '@tanstack/react-query';
import {toast} from "react-hot-toast";

const useOnboarding = () => {
    const queryClient = useQueryClient();
    const {mutate,error,isPending} = useMutation({
        mutationKey:['onboarding'],
        mutationFn:onboarding,
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:['authUser']});
            console.log("Onboarding Successfully Completed");
            toast.success("Onboarding Successfully Completed");
        }
    })
    return {mutate,error,isPending};
}

export default useOnboarding