import { Divider, Button } from "@mantine/core";
import { Link,useNavigate } from "react-router-dom";
import { IconArrowLeft } from '@tabler/icons-react';
import { profile }  from "../Data/TalentData";
import Profile from "../TalentProfile/Profile";
import RecommendTalent from "../TalentProfile/RecommendTalent";
import Company from "../CompanyProfile/Company";
import SimilarCompanies from "../CompanyProfile/SimilarCompanies";
const CompanyPage=()=>{
    const navigate= useNavigate();
    return <div className="min-h-[90vh] bg-mine-shaft-950 font-poppins p-4">
        <Button leftSection={<IconArrowLeft size={20}/>} my="md" onClick={()=>navigate(-1)} color="brightSun.4" variant="light">
          Back
        </Button>
      <div className="flex gap-5 justify-between">
        <Company/>
        <SimilarCompanies/>
      </div>
    </div>
}
export default CompanyPage;