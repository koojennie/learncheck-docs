import React from "react";
import { JsonBlock } from "./JsonBlock";
import { Code, Book, Box } from "lucide-react";

const methodColor = {
  GET: "bg-emerald-400",
  POST: "bg-blue-400",
  PUT: "bg-yellow-500",
  DELETE: "bg-red-500",
};

function resolveExample(value, ep) {
  if (typeof value !== "string") return value;

  if (!value.startsWith("see:")) return value;

  try {
    const path = value.replace("see:", "").trim();
    const parts = path.split(".");

    let ref = ep;
    for (const key of parts) {
      ref = ref[key];
    }
    return ref ?? value;
  } catch {
    return value;
  }
}

const EndpointCard = ({ ep }) => {
  return (
    <section
      id={ep.url.replace(/\//g, "-")}
      className="
        relative
        bg-white dark:bg-background 
        border border-gray-200 dark:border-slate-700
        rounded-2xl p-6 mb-10 shadow-sm
        hover:shadow-xl transition-all duration-300
      "
    >
      <div className="absolute inset-0 pointer-events-none border border-transparent rounded-2xl bg-linear-to-br from-blue-500/20 to-purple-500/10 opacity-0 hover:opacity-100 transition-all"></div>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span
            className={`${
              methodColor[ep.method]
            } text-white px-3 py-1 rounded-md text-sm font-medium shadow`}
          >
            {ep.method}
          </span>
          <h3 className="text-lg font-bold dark:text-white tracking-tight">
            {ep.url}
          </h3>
        </div>
        <Code className="w-5 h-5 text-gray-400 dark:text-gray-100" />
      </div>

      <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
        {ep.description}
      </p>

      {/* Divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-300 dark:via-slate-600 to-transparent my-5"></div>

      {/* Request Body */}
      {ep.body && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-1">
            <Book className="w-4 h-4 text-blue-500 dark:text-blue-400" />
            <h4 className="font-semibold dark:text-white">Request Body</h4>
          </div>
          <JsonBlock json={ep.body} />
        </div>
      )}

      {/* Response */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <Box className="w-4 h-4 text-purple-500 dark:text-purple-400" />
          <h4 className="font-semibold dark:text-white">Response</h4>
        </div>

        {/* RESOLVE "see: examples.xxx" → JSON */}
        <JsonBlock json={resolveExample(ep.response, ep)} />
      </div>

      {/* Path Params */}
      {ep.params?.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold dark:text-white mb-2">
            Path Parameters
          </h4>

          <table className="w-full text-sm border dark:border-neutral-700 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-100 dark:bg-[#2a2a2a] text-left">
                <th className="p-2">Name</th>
                <th className="p-2">Type</th>
                <th className="p-2">Description</th>
              </tr>
            </thead>
            <tbody>
              {ep.params.map((p, i) => (
                <tr
                  key={i}
                  className="
              border-t border-gray-200 dark:border-neutral-600 
              odd:bg-gray-50 even:bg-gray-100
              dark:odd:bg-neutral-800 dark:even:bg-neutral-900
            "
                >
                  <td className="p-2">{p.name}</td>
                  <td className="p-2">{p.type}</td>
                  <td className="p-2">{p.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Query Params */}
      {ep.queryParams?.length > 0 && (
        <div className="mb-6">
          <h4 className="font-semibold dark:text-white mb-2">
            Query Parameters
          </h4>

          <table className="w-full text-sm border dark:border-neutral-700 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-100 dark:bg-[#2a2a2a] text-left">
                <th className="p-2">Name</th>
                <th className="p-2">Type</th>
                <th className="p-2">Description</th>
              </tr>
            </thead>
            <tbody>
              {ep.queryParams.map((p, i) => (
                <tr
                  key={i}
                  className="
              border-t border-gray-200 dark:border-neutral-600 
              odd:bg-gray-50 even:bg-gray-100
              dark:odd:bg-neutral-800 dark:even:bg-neutral-900
            "
                >
                  <td className="p-2">{p.name}</td>
                  <td className="p-2">{p.type}</td>
                  <td className="p-2">{p.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Additional Example Blocks (ONLY if used) */}
      {ep.examples && (
        <div className="mt-8 pt-4 border-t dark:border-slate-700">
          <h4 className="font-semibold mb-3 dark:text-white">Examples</h4>

          {Object.entries(ep.examples).map(([key, value]) => (
            <div key={key} className="mb-4">
              <p className="font-medium mb-1 dark:text-gray-300">{key}</p>
              <JsonBlock json={value} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default EndpointCard;
