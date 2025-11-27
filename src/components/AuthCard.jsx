export default function AuthCard({ title, children }) {
  return (
    <div
      className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md border border-gray-200 animate-fadeInUp"
      style={{ animationDelay: "0.15s" }}
    >
      <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-8">
        {title}
      </h2>

      {children}
    </div>
  );
}