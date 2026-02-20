import React from "react";
import { useParams, Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "5 Fat-Loss Mistakes Busy Men Make",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_tXLf6oUQdMIVypVbmTVNXQB5qid0SL5RagP_DL9oNQ&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfhbEH25kfCI1lG-xvokV8YiwYaTgZqKHlkhI0tm-mkg&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRX-qiYbczZB3sEuzR7dGRS6WdU1i235LL3uCXTUv8nuA&s=10"
    ],
    content: `
Busy men often make mistakes that slow their fat-loss progress. One common mistake is skipping meals, which leads to overeating later in the day. Many rely solely on cardio and ignore resistance training, which is crucial for maintaining muscle while losing fat. Not tracking progress properly makes it hard to know what’s working. Extreme diets can also be unsustainable and harmful over time.  

To avoid these mistakes, focus on a balanced approach: eat nutrient-dense meals regularly, combine strength training with cardio, track your results weekly, and follow a plan that you can realistically maintain. Remember, consistency beats intensity. Small daily wins compound into major transformations over 12 weeks.  

Another often-overlooked factor is sleep. Lack of proper rest can affect hormones like cortisol and leptin, making fat loss harder. Managing stress is equally important—high stress can trigger emotional eating. Simple habits like meal prepping, scheduling workouts, and using a food journal can make sticking to your plan much easier.  

Finally, patience is key. Fat loss is not linear, and there will be weeks of slower progress. Celebrate small victories and focus on long-term results rather than quick fixes. By understanding and avoiding these common mistakes, busy men can achieve sustainable fat-loss results without extreme sacrifice or burnout.
    `,
  },
  {
    id: 2,
    title: "The Ultimate Guide to Eating Out While Losing Fat",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX1j7JofgngwLw0hzF1BYWKLhu2nGtRLPoy_5RuH3PGA&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI3-wvwLepFXhrXV26g6E6vXT4sP5sO9tXI7FkzQk26Q&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqyHeflJ6HXXWt22QHR_7yaGh6u-CrEwfEV_98WnLR6Q&s=10"
    ],
    content: `
Eating out doesn’t have to ruin your fat-loss journey. The key is making smart choices and planning ahead. Start by choosing restaurants that offer lean proteins like grilled chicken, fish, or tofu, and pair them with vegetables or salads. Avoid sugary drinks, heavy sauces, and fried sides. Portion control is essential; consider sharing dishes or taking half home.  

Ask for dressings and sauces on the side so you can control how much you use. Opt for grilled, baked, or steamed cooking methods instead of fried. Include high-fiber options like beans, vegetables, and whole grains to stay fuller longer.  

Even socializing doesn’t have to disrupt your progress. Have a healthy snack before going out to avoid overeating. Be mindful of alcohol intake—it adds empty calories quickly. Practice ordering strategically: appetizers as meals, side salads instead of fries, and sparkling water instead of soda.  

By following these strategies, you can enjoy restaurant meals without sabotaging your fat-loss goals. Over time, practicing these habits makes eating out stress-free, sustainable, and aligned with your fitness journey. Consistency in your choices outside the gym is just as important as your workouts.
    `,
  },
  {
    id: 3,
    title: "Quick 20-Minute Workouts for Busy Schedules",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgLTGS11QGWXss-yp6uHOezoZEsThiZVL7wYhx9fR_yw&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRR02IruowwPVq_-X2Wj0b-iyQhJBFAUspIx2BJOT45g&s=10",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiWm0fDO-ZmtU7p5rYDeyqvs8s9YSWIZ_en95gpkSCnw&s=10"
    ],
    content: `
If you’re busy but want results, short, intense workouts are the solution. These 20-minute sessions focus on high-intensity circuit training combining strength and cardio for maximum fat loss. Compound exercises like squats, push-ups, lunges, and rows target multiple muscle groups at once.  

Minimal equipment is needed, so you can perform these workouts at home or in the gym. Start with a 2-minute warm-up, then perform 30-second intervals of exercises with 15-second rests in between. Repeat the circuit 3-4 times. Include a cool-down stretch at the end to prevent injury.  

Consistency is more important than duration; doing these quick workouts 3-4 times per week yields noticeable fat-loss results over time. Pair with proper nutrition and adequate rest to maximize results.  

For variety, alternate exercises weekly and gradually increase intensity. Track progress to stay motivated. Even if life is hectic, these short, effective workouts make staying fit realistic. Remember, quality over quantity—focused effort in 20 minutes can be more effective than an unfocused hour-long session.
    `,
  },
];

export default function BlogPage() {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-white">
        <h1 className="text-4xl font-bold">Blog Not Found</h1>
        <Link to="/blog" className="text-orange-500 ml-4 hover:underline">
          Go Back
        </Link>
      </div>
    );
  }

  return (
    <section className="w-full bg-black text-white px-6 py-16">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        {blog.images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`${blog.title} ${index + 1}`}
            className="w-full h-64 md:h-96 object-cover rounded-xl"
          />
        ))}

        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">{blog.title}</h1>
        <p className="text-gray-300 whitespace-pre-line leading-relaxed text-lg">
          {blog.content}
        </p>

        <Link
          to="/blog"
          className="mt-8 inline-block text-orange-500 font-semibold hover:underline"
        >
          ← Back to Blogs
        </Link>
      </div>
    </section>
  );
}