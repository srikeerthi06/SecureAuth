import axios from "axios";

export const getLocationName = async (latitude, longitude) => {
  try {
    const response = await axios.get(
      "https://nominatim.openstreetmap.org/reverse",
      {
        params: {
          format: "jsonv2",
          lat: latitude,
          lon: longitude,
        },
        headers: {
          "Accept-Language": "en",
        },
      }
    );

    const address = response.data.address;
    console.log(address);

    return {
  city:
    address.city ||
    address.town ||
    address.village ||
    address.county ||
    address.state_district ||
    address.municipality ||
    address.state ||
    "Unknown",

  country: address.country || "",
};
  } catch (err) {
    console.error(err);
    return {
      city: "Unknown",
      country: "",
    };
  }
};