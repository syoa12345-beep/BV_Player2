; BV MV Player - 윈도우 "기본 앱" 목록에 나타나도록 등록
!macro customInstall
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities" "ApplicationName" "BV MV Player"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities" "ApplicationDescription" "BV Korea 음악/영상 플레이어"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities" "ApplicationIcon" "$INSTDIR\${APP_EXECUTABLE_FILENAME},0"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities\FileAssociations" ".mp3" "mp3"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities\FileAssociations" ".wav" "wav"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities\FileAssociations" ".flac" "flac"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities\FileAssociations" ".m4a" "m4a"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities\FileAssociations" ".aac" "aac"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities\FileAssociations" ".ogg" "ogg"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities\FileAssociations" ".opus" "opus"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities\FileAssociations" ".mp4" "mp4"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities\FileAssociations" ".webm" "webm"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities\FileAssociations" ".mov" "mov"
  WriteRegStr HKCU "Software\BVKorea\BVMVPlayer\Capabilities\FileAssociations" ".mkv" "mkv"
  WriteRegStr HKCU "Software\RegisteredApplications" "BV MV Player" "Software\BVKorea\BVMVPlayer\Capabilities"
  System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0, p 0, p 0)'
!macroend

!macro customUnInstall
  DeleteRegValue HKCU "Software\RegisteredApplications" "BV MV Player"
  DeleteRegKey HKCU "Software\BVKorea\BVMVPlayer"
  System::Call 'shell32::SHChangeNotify(i 0x08000000, i 0, p 0, p 0)'
!macroend
