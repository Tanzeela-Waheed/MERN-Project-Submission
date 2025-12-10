import React, { useEffect, useState } from "react";
import Loader from "../../layouts/Loader";
import { useParams } from "react-router-dom";

import axios from "axios";
import apis from "../../config/apis";
import { successToast, errorToast } from "../../helpers/toastify";

const ActivateAccount = () => {
  const [loader, setLoader] = useState(false);
  const { token } = useParams();

  useEffect(() => {
    token && activateAccount();          // ⬅️URL se token milne k baad,activate-acc call hoga.
  }, [token]);

  const activateAccount = async () => {
    try {
      setLoader(true);  //⬇️ jabh bhi api call krenge awaite lgana he.✔️
      const { data } = await axios.post(`${apis.auth}/signup`, { token });  //← loading start hoi, api hit hoi,token decode hoa.

      if (data?.message) {
        successToast(data.message);
        setLoader(false);
      }

      if (data?.error) {
        errorToast(data.error);
        setLoader(false);
      }
    } catch (err) {
            setLoader(false);
      console.log(err.message);
    }
  };

  return <div className="mt-96">{loader && <Loader />}</div>;
};

export default ActivateAccount;
