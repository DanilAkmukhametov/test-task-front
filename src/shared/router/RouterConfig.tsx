import MainPage from "../../pages/MainPage/MainPage";
import SignInPage from "../../pages/SignInPage/SignInPage";
import SignUpPage from "../../pages/SignUpPage/SignUpPage";

export enum AppRoutes {
   MAIN_PAGE = 'main',
   SIGN_IN = 'signin',
   SIGN_UP = 'signup',
   // last
   //NOT_FOUND = 'not_found',
}

export const RoutePath = {
    [AppRoutes.MAIN_PAGE]: '/',
    [AppRoutes.SIGN_IN]: '/sign-in',
    [AppRoutes.SIGN_UP]: '/sign-up',
};

export const RouteConfig = {
    [AppRoutes.MAIN_PAGE]: {
        path: RoutePath.main,
        element: <MainPage />,
    },
    [AppRoutes.SIGN_IN]: {
        path: RoutePath.signin,
        element: <SignInPage />,
    },
    [AppRoutes.SIGN_UP]: {
        path: RoutePath.signup,
        element: <SignUpPage />,
    },
    // [AppRoutes.NOT_FOUND]: {
    //     path: RoutePath.not_found,
    //     element: <PageNotFound />,
    // },
};