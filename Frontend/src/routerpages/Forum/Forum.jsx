import { Routes, Route } from "react-router-dom";
import ForumBox from "../../pages/ForumBox";

function Forum() {
  return (
    <div style={{ position: "relative", zIndex: 1 }}>
      <Routes>
        <Route path="/forum" element={<ForumBox />} />
      </Routes>
    </div>
  );
}

export default Forum;




