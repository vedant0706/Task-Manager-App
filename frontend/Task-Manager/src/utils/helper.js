import { BASE_URL } from "./apiPaths";

export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}


export const addThousandsSeparator = (num) => {
    if (num == null || isNaN(num)) return "";

    const [integerPart, fractionalPart] = num.toString().split(".");
    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    return fractionalPart
        ? `${formattedInteger}.${fractionalPart}` : formattedInteger;
};

/** Return a time-of-day greeting based on the user's local hour. */
export const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
};

/** Rewrite localhost upload URLs to the active backend BASE_URL for production. */
export const getImageUrl = (url) => {
    if (!url) return null;
    if (url.startsWith("http://localhost:8000")) {
        return url.replace("http://localhost:8000", BASE_URL);
    }
    if (url.startsWith("/uploads/")) {
        return `${BASE_URL}${url}`;
    }
    return url;
};