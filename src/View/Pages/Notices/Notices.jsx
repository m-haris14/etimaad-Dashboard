import { useEffect, useState, useContext } from "react";
import axios from "axios";
import NoticeBox from "../../../Component/Notices/NoticeBox";
import { AuthContext } from "../../Layout/AuthContext";

const Notices = () => {
  const { user, token } = useContext(AuthContext);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      if (!user || !user._id) return;

      try {
        const res = await axios.get("http://localhost:5000/announcement", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // FILTER announcements for current user
        const visibleAnnouncements = res.data.filter((ann) => {
          if (ann.targetType === "all") return true; // all employees
          if (ann.targetType === "department" && user.department) {
            return String(ann.targetValue) === String(user.department);
          }
          if (ann.targetType === "employee" && Array.isArray(ann.targetValue)) {
            return ann.targetValue.map(String).includes(String(user._id));
          }
          return false;
        });

        setAnnouncements(visibleAnnouncements);
      } catch (err) {
        console.error("Error fetching announcements:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, [user, token]);

  if (loading) return <p className="text-center">Loading announcements...</p>;

  return (
    <div>
      <div className="mb-6">
        <p className="text-2xl font-semibold">HR Announcements</p>
        <p className="text-md text-gray-500">
          Stay updated with company notices and announcements
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {announcements.length > 0 ? (
          announcements.map((ann) => (
            <NoticeBox
              key={ann._id}
              title={ann.title}
              category={ann.category}
              date={new Date(ann.date || ann.createdAt).toLocaleDateString(
                "en-GB",
                { day: "2-digit", month: "long", year: "numeric" }
              )}
              content={ann.content}
              mail={ann.mail}
            />
          ))
        ) : (
          <p className="text-center col-span-3">No Announcements Available</p>
        )}
      </div>
    </div>
  );
};

export default Notices;
