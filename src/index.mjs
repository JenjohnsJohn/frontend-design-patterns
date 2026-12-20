export function history(initial) {
  const stack=[structuredClone(initial)];
  let cursor=0;
  const read=()=>structuredClone(stack[cursor]);
  return {
    read,
    commit(value){stack.splice(cursor+1,Infinity,structuredClone(value));cursor++;return read()},
    undo(){cursor=Math.max(0,cursor-1);return read()},
    redo(){cursor=Math.min(stack.length-1,cursor+1);return read()}
  };
}
