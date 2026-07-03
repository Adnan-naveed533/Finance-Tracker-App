import http from "./http";

const fetcher = async (url) => {
    // Kisi try-catch ki zaroorat nahi hai, error ko khud throw hone dein
    const { data } = await http.get(url);
    return data;
}

export default fetcher;