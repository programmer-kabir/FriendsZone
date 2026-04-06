import Sidebar from "@/component/Sidebar/Sidebar";

const MainLayout = ({ children }) => {
  return (
    <div className="flex">
      <Sidebar />

      {/* Content */}
      <div className="ml-[250px] w-full p-6">{children}</div>
    </div>
  );
};

export default MainLayout;
