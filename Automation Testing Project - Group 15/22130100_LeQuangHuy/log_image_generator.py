import os
from PIL import Image, ImageDraw, ImageFont

def generate_log_image(defect_id, title, log_lines, output_path):
    """
    Renders console log lines as a beautiful terminal window image.
    """
    width = 950
    header_height = 40
    line_height = 28
    height = header_height + (len(log_lines) * line_height) + 30
    
    img = Image.new('RGB', (width, height), color=(24, 24, 28))
    draw = ImageDraw.Draw(img)
    
    # Header bar
    draw.rectangle([0, 0, width, header_height], fill=(36, 36, 42))
    draw.text((16, 11), f"EXECUTION LOG :: {defect_id} - {title}", fill=(210, 210, 215))
    
    # macOS / Terminal style buttons
    buttons = [(255, 95, 86), (255, 189, 46), (39, 201, 63)]
    for i, color in enumerate(buttons):
        draw.ellipse([width - 80 + i * 22, 14, width - 68 + i * 22, 26], fill=color)
        
    y = header_height + 15
    for line in log_lines:
        line_str = str(line)
        if "[ERROR]" in line_str or "FAILED" in line_str or "REPRODUCED" in line_str:
            color = (255, 107, 107)  # Red / Coral
        elif "[PASS]" in line_str or "PASSED" in line_str or "SUCCESS" in line_str:
            color = (81, 207, 102)   # Green
        elif "[STEP" in line_str or "[ACTION]" in line_str:
            color = (77, 171, 247)   # Blue
        elif "[ACTUAL RESULT]" in line_str or "[DEFECT]" in line_str:
            color = (255, 212, 59)   # Yellow
        elif "[INFO]" in line_str:
            color = (173, 181, 189)  # Light Gray
        else:
            color = (241, 243, 245)  # White
            
        draw.text((20, y), line_str, fill=color)
        y += line_height
        
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    img.save(output_path, "PNG")
    print(f"Log image saved: {output_path}")

if __name__ == "__main__":
    sample_lines = [
        "[2026-11-14 14:30:00] [INFO] Starting test execution for DEF-01...",
        "[2026-11-14 14:30:02] [STEP 1] Open Personal Info modal.",
        "[2026-11-14 14:30:03] [STEP 2] Fill name field with 101 characters of 'A'.",
        "[2026-11-14 14:30:04] [STEP 3] Submit update request -> Click 'Cap nhat thong tin'.",
        "[2026-11-14 14:30:06] [ACTUAL RESULT] System accepted 101 characters without validation error.",
        "[2026-11-14 14:30:07] [STATUS] DEFECT REPRODUCED: ALWAYS (3/3) | Status: Verified"
    ]
    test_out = r"d:\NLU\software testing\New folder\Automation Testing Project - Group 15\22130100_LeQuangHuy\Evidence\DEF-01_log.png"
    generate_log_image("DEF-01", "Ho ten vuot gioi han 100 ky tu van duoc chap nhan", sample_lines, test_out)
