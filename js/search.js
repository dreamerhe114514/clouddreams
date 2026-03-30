// 搜索功能实现
function searchFunc(path, search_id, content_id) {
    'use strict';
    $.ajax({
        url: path,
        dataType: "xml",
        success: function( xmlResponse ) {
            // 获取搜索数据
            var datas = $("entry", xmlResponse).map(function() {
                return {
                    title: $("title", this).text(),
                    content: $("content", this).text(),
                    url: $("url", this).text()
                };
            }).get();

            var $input = document.getElementById(search_id);
            var $searchPanel = document.querySelector('.search-panel');

            // 动态创建搜索结果容器
            var $resultContent = document.createElement('div');
            $resultContent.id = content_id;
            $resultContent.className = 'search-result-container';
            $searchPanel.appendChild($resultContent);

            $input.addEventListener('input', function() {
                var str = '<ul class="search-result-list">';
                var keywords = this.value.trim().toLowerCase().split(/[\s-]+/);
                $resultContent.innerHTML = "";

                if (this.value.trim().length <= 0) {
                    return;
                }

                // 对结果进行搜索
                datas.forEach(function(data) {
                    var isMatch = true;
                    var content_index = [];
                    var data_title = data.title.trim().toLowerCase();
                    var data_content = data.content.trim().replace(/<[^>]+>/g, "").toLowerCase();
                    var data_url = data.url;
                    var index_title = -1;
                    var index_content = -1;
                    var first_occur = -1;
                    var match_in_title = false;

                    // 只匹配包含所有关键词的结果
                    keywords.forEach(function(keyword, i) {
                        index_title = data_title.indexOf(keyword);
                        index_content = data_content.indexOf(keyword);

                        if (index_title < 0 && index_content < 0) {
                            isMatch = false;
                        } else {
                            if (index_title >= 0) {
                                match_in_title = true;
                            }
                            if (index_content < 0) {
                                index_content = 0;
                            }
                            if (i == 0) {
                                first_occur = index_content;
                            }
                        }
                    });

                    // 显示搜索结果
                    if (isMatch) {
                        // 高亮标题中的关键词
                        var highlighted_title = data.title;
                        keywords.forEach(function(keyword) {
                            var regS = new RegExp(keyword, "gi");
                            highlighted_title = highlighted_title.replace(regS, '<em class="search-keyword">' + keyword + '</em>');
                        });

                        str += '<li><a href="' + data_url + '" class="search-result-title">' + highlighted_title + '</a>';
                        var content = data.content.trim().replace(/<[^>]+>/g, "");
                        
                        // 如果在标题中找到关键词但在内容中没找到，显示标题作为摘要
                        if (match_in_title && first_occur < 0) {
                            str += '<p class="search-result">标题匹配: ' + highlighted_title + '</p>';
                        } else if (first_occur >= 0) {
                            // 截取包含关键词的上下文
                            var start = first_occur - 60;
                            var end = first_occur + 60;
                            if (start < 0) {
                                start = 0;
                            }
                            if (end > content.length) {
                                end = content.length;
                            }
                            var match_content = content.substring(start, end);
                            // 高亮关键词
                            keywords.forEach(function(keyword) {
                                var regS = new RegExp(keyword, "gi");
                                match_content = match_content.replace(regS, '<em class="search-keyword">' + keyword + '</em>');
                            });
                            str += '<p class="search-result">' + match_content + '...</p>';
                        }
                        str += '</li>';
                    }
                });
                str += '</ul>';
                $resultContent.innerHTML = str;
            });
        },
        error: function(xhr, status, error) {
            console.error('搜索请求失败:', error);
            var $input = document.getElementById(search_id);
            var $searchPanel = document.querySelector('.search-panel');
            var $resultContent = document.createElement('div');
            $resultContent.id = content_id;
            $resultContent.className = 'search-result-container';
            $resultContent.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">搜索服务暂时不可用，请稍后再试</p>';
            $searchPanel.appendChild($resultContent);
        }
    });
}
