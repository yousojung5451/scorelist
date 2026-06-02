import React, { useEffect, useState } from "react";
import { ref, push, set, onValue } from "firebase/database";
import { db } from "./firebase";

function App() {
  const [form, setForm] = useState({
    userId: "",
    name: "",
    phone: "",
    address: "",
  });

  const [members, setMembers] = useState([]);

  const onChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (!form.userId || !form.name || !form.phone || !form.address) {
      alert("모든 값을 입력하세요.");
      return;
    }

    const newMemberRef = push(ref(db, "members"));

    await set(newMemberRef, {
      id: newMemberRef.key,
      userId: form.userId,
      name: form.name,
      phone: form.phone,
      address: form.address,
    });

    alert("저장되었습니다.");

    setForm({
      userId: "",
      name: "",
      phone: "",
      address: "",
    });
  };

  useEffect(() => {
    const membersRef = ref(db, "members");

    const unsubscribe = onValue(membersRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const list = Object.values(data);
        setMembers(list);
      } else {
        setMembers([]);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="container">
      <h1>회원 정보 입력</h1>
      <p className="sub-title">Firebase Realtime Database - members 노드 사용</p>

      <form className="member-form" onSubmit={onSubmit}>
        <input
          type="text"
          name="userId"
          placeholder="아이디"
          value={form.userId}
          onChange={onChange}
        />

        <input
          type="text"
          name="name"
          placeholder="이름"
          value={form.name}
          onChange={onChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="전화번호"
          value={form.phone}
          onChange={onChange}
        />

        <input
          type="text"
          name="address"
          placeholder="주소"
          value={form.address}
          onChange={onChange}
        />

        <button type="submit">저장</button>
      </form>

      <h2>회원 목록</h2>

      <table>
        <thead>
          <tr>
            <th>아이디</th>
            <th>이름</th>
            <th>전화번호</th>
            <th>주소</th>
          </tr>
        </thead>

        <tbody>
          {members.length === 0 ? (
            <tr>
              <td colSpan="4">등록된 회원이 없습니다.</td>
            </tr>
          ) : (
            members.map((member) => (
              <tr key={member.id}>
                <td>{member.userId}</td>
                <td>{member.name}</td>
                <td>{member.phone}</td>
                <td>{member.address}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;