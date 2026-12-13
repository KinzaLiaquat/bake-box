
import { useState, useEffect } from "react";

function CourseFinder() {
  const [category, setCategory] = useState("All");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const categories = ["All", "Web", "Programming", "Data", "Design"];

  useEffect(() => {
    setLoading(true);
    setError("");

    const url =
      category === "All"
        ? "/courses"
        : `/courses?category=${encodeURIComponent(category)}`;

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load courses. Please try again.");
        }
        return res.json();
      })
      .then((data) => {
        const courseList = Array.isArray(data)
          ? data
          : data.courses || data.results || [];

        setCourses(courseList);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [category]);

  const totalHours = courses.reduce(
    (total, course) => total + Number(course.hours || 0),
    0
  );

  return (
    <section>
      <h2>Course Finder</h2>

      <div>
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "chip on" : "chip"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {loading && <p>Loading courses...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        <>
          <p>
            {courses.length} courses, {totalHours} hours in total
          </p>

          {courses.length === 0 ? (
            <p>No courses found.</p>
          ) : (
            courses.map((course, index) => (
              <div className="card" key={course.id || index}>
                <h3>{course.title}</h3>
                <p>Category: {course.category}</p>
                <p>Hours: {course.hours}</p>
                <p>
                  Price:{" "}
                  {Number(course.price) === 0
                    ? "Free"
                    : `Rs ${course.price}`}
                </p>
              </div>
            ))
          )}
        </>
      )}
    </section>
  );
}

export default CourseFinder;
