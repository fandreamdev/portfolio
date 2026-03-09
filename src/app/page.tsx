import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 md:p-24 bg-zinc-950">
      {/* 核心内容区 */}
      <div className="max-w-3xl text-center space-y-8">
        {/* 极客风的问候语 */}
        <div className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1 text-sm font-medium text-zinc-300">
          <span className="flex h-2 w-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
          Available for new opportunities
        </div>

        {/* 压迫感极强的大标题 */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
          Builder of <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            Robust Backends
          </span>{" "}
          <br className="hidden md:block" />& Digital Products.
        </h1>

        {/* 身份描述 */}
        <p className="mx-auto text-zinc-400 text-lg md:text-xl max-w-xl">
          Hi, I'm <span className="text-zinc-200 font-semibold">Fandream</span>.
          A software architect with 3 years of Java experience, now crafting
          modern full-stack experiences.
        </p>

        {/* 召唤按钮组 */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            size="lg"
            className="w-full sm:w-auto bg-zinc-100 text-zinc-900 hover:bg-zinc-200 font-bold"
          >
            View My Projects
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white"
          >
            Contact Me
          </Button>
        </div>
      </div>
    </main>
  );
}
