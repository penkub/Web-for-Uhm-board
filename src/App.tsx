import { useState, useEffect, useCallback } from "react";
import Post from "./components/Post";
import type { postProps } from "./components/Post";
import { supabase } from "./lib/supabaseClient";
function App() {
  const [postList, setPostList] = useState<postProps[]>([]);
  const [creating, setCreating] = useState(false);
  const [titleInput, setTitleInput] = useState<string>("");
  const [detailsInput, setDetailsInput] = useState<string>("");
  const getPosts = useCallback(async function () {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      console.error(error);
      return;
    }
    setPostList(data ?? []);
  }, []);
  useEffect(() => {
    getPosts();
  }, [getPosts]);

  const startCreate = () => {
    setCreating(true);
  };

  const create = async () => {
    if(!titleInput||!detailsInput){
      alert("Enter your uhm thing first!");
      return
    }
    const { data, error } = await supabase
      .from("messages")
      .insert({
        title: titleInput,
        details: detailsInput,
        likes: 0,
        hates: 0,
      })
      .select();

    if (error) {
      console.error("Error inserting data:", error.message);
      return;
    }
    setPostList([data[0], ...postList]);
    setCreating(false);
  };

  return (
    <div className="w-screen select-none flex text-2xl overflow-scroll gap-4 text-white items-center flex-col h-screen pattern-background">
      <div
        className={
          creating
            ? "absolute w-screen h-screen bg-black/50 flex justify-center items-center"
            : "absolute w-screen h-screen  bg-black hidden"
        }
      >
        <div className="text-black flex flex-col gap-6 p-5 opacity-100 min-h-12/20 w-2/5 rounded-2xl bg-white">
          <h1 className=" font-bold text-4xl">Create a post</h1>
          <div className="flex flex-col gap-2">
            <div className="w-full flex flex-row ">
              <div className="w-1/2 ">Enter Title:</div>
              <div className="w-1/2">
                <input
                  onBlur={(e) => {if(!e.target.value){alert("Enter title first!")}}}
                  onChange={(e) => {
                    setTitleInput(e.target.value);
                  }}
                  type="text"
                  maxLength={100}
                  className=" border-2 text-lg rounded-full p-2 w-full"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div>Enter details:</div>
              <textarea
                onBlur={(e) => {if(!e.target.value){alert("Enter desc first!")}}}
                onChange={(e) => {
                  setDetailsInput(e.target.value);
                }}
                className="border-2 text-lg resize-none min-h-50 p-2 rounded-2xl w-full"
              ></textarea>
            </div>
          </div>
          <div
            onClick={create}
            className="text-xl place-self-end bg-black text-white py-1 px-2 min-w-20 flex justify-center items-center rounded-full cursor-pointer"
          >
            Post
          </div>
        </div>
      </div>
      <div className="w-screen min-h-1/3 flex justify-center items-center flex-col gap-5  ">
        <h1 className="text-6xl font-bold">Welcome to Web for Uhm.</h1>
        <p className="text-xl font-semibold w-200 text-wrap text-center">
          Web for Uhm is a web forum that people post uhh about uhmmm
          everything. You can also spam likes and hate as much as you want on a post, take full freedom to express your feelings :D
        </p>
      </div>
      <div className="w-200 flex justify-between">
        <button onClick={startCreate} className="text-2xl cursor-pointer">
          create
        </button>
        <button onClick={getPosts} className="text-2xl cursor-pointer">
          refresh
        </button>
      </div>
      <div className="w-200 mb-5 flex flex-col gap-4">
        {postList.map((props) => (
          <Post key={props.id} {...props}></Post>
        ))}
      </div>
    </div>
  );
}

export default App;
