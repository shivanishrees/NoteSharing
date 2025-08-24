import React, { useState } from "react";
import { Dropbox } from "dropbox";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const ACCESS_TOKEN = "sl.u.AF-bvz5YY01f_uYQDEHfpSePH_kyQkswHIAXJX5PQSwxyG1EowCIEz-14Q4O_NcI70SLDLIHdKwZOJ994JRhesAo5SY8Ax2usz4TRoyy8zmNsTzCOi3asv49CKN1d0arkIF2TrcRAgaFmCVPgyjhfIeZ_XZBM377tMRHxSma-qWycuoqUnoR0OENov3Mh6ZRY__NszZtg09VBmGe6F8cpMaKeIf6CJQFTiIPLiw9z-4_90E5ipYwB0HwQrsq9Qre2Y5ly_Suplablgrsq_bhZrgc0WnchaAN70FR_wTdCzKABBiqGAget9Fbcgc5hdTU2gmfWN9IAIDk3K8xCzh0ULzXv6TgsNJ8nKqNCqF6jxCNRMm518iFbEEJGmHrFFeZ2OVtqQB-ucKKGTM02V4mairQ7xYhX9xh3-McTzpJXYaeSDXc5zAwnMMeFA3mLpr2NSJL7f8IwEsRJpvg1DjdRhBNqOb3WrWMQ4ZLkI-LA80yjNFOi5vqohy7gCvFNmj8admtsHRHG0kyAyR5bgEiz2RRG0Uf68NOESSpxw6eFznV1hhsxCJcrfRCT-SMMhKCI-OrTbB4MOW2shoC6DWXtLpOFf1bepnlF_HJiwBubQd1Y_z30DXyQyqYL0OBOCEjgPwiLy9J9A9SXPEw0q3T92Df0r3zX_1H4w4hgRiBHOCzj6BWTPHjzKA3Xkr33pr5wpRz88EdjajqbqzDU6wnTBIuxMijvZX_0k2TU_T3Fr_ks6iklmQdsneNFY1_F7DnALH-7yev12ns9RYtdSjD-sCVG9HPlJ4eJTNbceIAWzeMzXIgMmZFmpnyeNcf11KQp5VYxbirCT4s4NeeqaIvYmuJNOpLZTSyAvIKDGtH7DxysbDjZO3-G9nJ_LMejyCez0cNb8ULPnWXdl2YurizvTXwpgaHjdldGWMQbYFo19bsrYvrTJ_Xw0Ad2kwBKsdUJuXmleVR9VHg-s-95RyLDP_JhbX1KCMCkHPcij3pcfnN7ECmOZOA7xfQfUsB8j5TUI-w2_KB3H8_obqskvj0z-9cLanLUFnOOKEGddMOk-gxJwV4-9EsGicmyGdcNuFrt45eG0v_-qzcqsdHePoAwB6xIn3KILrZ5rIW9Bmt6XyHPrtQQpkehoPL1uLiN8UynI2NrDihK2N176czCoPWNWDFU_T5y9gsxgT6NLdGpGLjuTef0l7B1kEMk-lscGS3h3VCIxbg8njlMsZx2sQktsxJBQ-TigQU-LjCbgUbohfVXj-gq6g63VcaDzuY_18jWxqnKieL585EuJX1xUdYa5h8ioLFBqt6MrCgP3P-4nRblRdmyRZ2dcbgLNQzxRFYJJ91t7DDSzo09iIA50_SY37dt-iIz5klWcC0gYRSJm1qEEJH7LoV0Lx7yexTwP1XB03fBB9NrtXBMzc9kdXsQ7oXJuK3CUXdNuQrEuiU4FUpSrN1xxtW5eU53UN8nJtzGMY"; // put token here

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = () => {
    if (!file) {
      setStatus("Please choose a file first.");
      return;
    }

    const dbx = new Dropbox({ accessToken: ACCESS_TOKEN });
    setStatus("Uploading...");

    dbx
      .filesUpload({
        path: "/" + file.name,
        contents: file,
      })
      .then((response) => {
        console.log("Uploaded:", response);
        setStatus("✅ File uploaded successfully!");
      })
      .catch((error) => {
        console.error(error);
        setStatus("❌ Upload failed!");
      });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Dropbox Notes Sharing</h1>
      <input type="file" onChange={handleFileChange} />
      <br /><br />
      <button onClick={handleUpload}>Upload to Dropbox</button>
      <p>{status}</p>
    </div>
  );
}

export default App;
