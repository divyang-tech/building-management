// import { type SubmitHandler, useForm } from "react-hook-form";
// import { useDispatch } from "react-redux";

// import { zodResolver } from "@hookform/resolvers/zod";
// import Cookies from "js-cookie";

// import { fakeLoginApi } from "../../../db/auth";
// import { setSession } from "../../../db/auth/reducer";
// import type { FormValues } from "./types";
// import validationSchema from "./validation";
// import { setCookie } from "../../../db/session";

// const useLogin = () => {
//   const dispatch = useDispatch();

//   const formMethods = useForm<FormValues>({
//     defaultValues: { email: "", password: "" },
//     resolver: zodResolver(validationSchema),
//     mode: "all",
//   });

//   const onSubmit: SubmitHandler<FormValues> = async (data) => {
//     console.log(data, ">>>>>>>>>>> data");
//     const response = await fakeLoginApi(data);
//     // Set token in cookies
//     setCookie(response);
//     // Set session in redux
//     dispatch(
//       setSession({
//         email: response.email,
//         name: response.name,
//         token: response.token,
//       })
//     );
//   };

//   return { formMethods, onSubmit };
// };

// export default useLogin;


import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';

import { loginUser } from '../../../db/auth/auth.thunks';
import { UserRole } from '../../../db/auth/types';
import type { AppDispatch } from '../../../store/store';

type LoginFormInputs = {
  email: string;
  password: string;
};

export default function useLogin(loginType: 'default' | 'agency' | 'builder' = 'default') {
  const dispatch = useDispatch<AppDispatch>();

  const formMethods = useForm<LoginFormInputs>({
    defaultValues: {
      email: '',
      password: ''
    },
    mode: 'onBlur'
  });

  const onSubmit = async (data: { email: string; password: string }) => {
    let role: UserRole = UserRole.AGENT;

    if (loginType === 'agency') role = UserRole.AGENCY;
    else if (loginType === 'builder') role = UserRole.BUILDER;

    await dispatch(loginUser({ ...data, role }));
    // Optional: redirect after login
  };

  return { formMethods, onSubmit };
}
