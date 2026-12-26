import React, { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export interface postProps {
  id: number;
  title: string | undefined;
  details: string | undefined;
  likes: number;
  hates: number;
  created_at: string;
}

const Post = (props: postProps) => {
  const [likes, setLikes] = useState(props.likes);
  const [hates, setHates] = useState(props.hates);
  const [voting, setVoting] = useState(false);

  const updateReaction = async (field: "likes" | "hates") => {
    if (voting) return;
    setVoting(true);

    const currentValue = field === "likes" ? likes : hates;
    const nextValue = currentValue + 1;

    const { data, error } = await supabase
      .from("messages")
      .update({ [field]: nextValue })
      .eq("id", props.id)
      .select()
      .single();

    setVoting(false);

    if (error) {
      console.error(`Error updating ${field}:`, error.message);
      return;
    }

    if (field === "likes") {
      setLikes(data?.likes ?? nextValue);
    } else {
      setHates(data?.hates ?? nextValue);
    }
  };

  return (
    <div className="w-full box-border flex flex-col gap-2 bg-white text-black rounded-2xl p-3">
      <div className="flex justify-between">
        <div className="text-2xl font-semibold">{props.title}</div>
        <div>created at: {props.created_at.slice(0, 10)}</div>
      </div>
      <div className="text-lg min-h-[20vh] max-h-[30vh] p-4 h-full wrap-break-word overflow-scroll max-w-full text-wrap">
        {props.details}
      </div>
      <div className="flex gap-4 justify-end text-white text-xl">
        <button
          type="button"
          disabled={voting}
          onClick={() => updateReaction("likes")}
          className="bg-black px-2 py-1 min-w-20 flex justify-center items-center rounded-full cursor-pointer disabled:opacity-50"
        >
          Like: {likes}
        </button>
        <button
          type="button"
          disabled={voting}
          onClick={() => updateReaction("hates")}
          className="bg-black px-2 py-1 min-w-20 flex justify-center items-center rounded-full cursor-pointer disabled:opacity-50"
        >
          Hate: {hates}
        </button>
      </div>
    </div>
  );
};

export default Post;
