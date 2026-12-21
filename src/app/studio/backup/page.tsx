import { BackupPanel } from "@/components/studio/BackupPanel";

export default function StudioBackupPage() {
  return (
    <main>
      <h1>内容备份</h1>
      <p className="lead">导出或恢复站点文案。图片文件不在这份备份里，需要在图片页重新上传。</p>
      <BackupPanel />
    </main>
  );
}
