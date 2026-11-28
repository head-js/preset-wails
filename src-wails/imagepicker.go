package main

import (
	"net/url"
	"path/filepath"

	"github.com/wailsapp/wails/v3/pkg/application"
	"github.com/wailsapp/wails/v3/pkg/services/fileserver"
)

type SelectImageResult struct {
	Path       string `json:"path"`
	PreviewURL string `json:"previewURL"`
}

type ImagePickerService struct {
	window *application.WebviewWindow
	images *fileserver.FileserverService
}

func (s *ImagePickerService) SelectImage() (*SelectImageResult, error) {
	path, err := application.Get().Dialog.OpenFile().
		CanChooseFiles(true).
		AttachToWindow(s.window).
		PromptForSingleSelection()
	if err != nil {
		return nil, err
	}
	if path == "" {
		return nil, nil
	}
	s.images.Configure(&fileserver.Config{RootPath: filepath.Dir(path)})
	return &SelectImageResult{
		Path:       path,
		PreviewURL: "/selected-images/" + url.PathEscape(filepath.Base(path)),
	}, nil
}
