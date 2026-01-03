"use client";

export default function RandomGuyView() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-20 space-y-12 text-gray-200">

            <section className="space-y-6">
                <h1 className="text-5xl font-bold text-yellow-500">
                    Hi, I'm Idhanth Kathik! 👋
                </h1>
                <p className="text-2xl leading-relaxed text-gray-300">
                    Lovely to meet you, Random Stranger! Since you stumbled upon my portfolio,
                    I figured we might have some things in common.
                </p>
            </section>

            <section className="bg-zinc-900/50 p-8 rounded-xl border border-zinc-800">
                <h2 className="text-2xl font-bold mb-6 text-yellow-400">
                    Here are some things we might have in common...
                </h2>
                <ul className="grid md:grid-cols-2 gap-4 text-lg">
                    {[
                        "🍕 Coding late at night with pizza",
                        "🎵 Listening to Tamil rap",
                        "🤔 Googling error messages",
                        "☕ Consuming unhealthy amounts of Tea",
                        "🎮 Pretending to be good at games",
                        "🚀 Dreaming about space travel"
                    ].map((item, i) => (
                        <li key={i} className="flex items-center gap-3 p-3 bg-zinc-800 rounded hover:bg-zinc-700 transition">
                            {item}
                        </li>
                    ))}
                </ul>
            </section>

            <div className="pt-12 text-center">
                <p className="text-gray-500 mb-4">Want to know more about the professional me?</p>
                <a href="/" className="text-white underline hover:text-yellow-500">Go back and choose 'Recruiter'</a>
            </div>

        </div>
    );
}
